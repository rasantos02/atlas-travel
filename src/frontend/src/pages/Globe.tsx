import type { CountryPublic } from "@/backend";
import {
  useCountries,
  useUpdateCountryNotes,
  useUpdateCountryStatus,
} from "@/lib/backend-client";
import type { TravelStatus } from "@/types";
import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";

// ─── Constants ────────────────────────────────────────────────────────────────

const STATUS_HEX: Record<string, number> = {
  visited: 0x3b82f6,
  lived: 0xf59e0b,
  wishlist: 0x10b981,
};

const STATUS_CSS: Record<string, string> = {
  visited: "#3b82f6",
  lived: "#f59e0b",
  wishlist: "#10b981",
};

const STATUS_LABELS: Record<string, string> = {
  visited: "Visited",
  lived: "Lived in",
  wishlist: "Wishlist",
};

const GEOJSON_URL =
  "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson";
const EARTH_TEXTURE = "https://unpkg.com/three-globe/example/img/earth-day.jpg";
const WATER_SPECULAR =
  "https://unpkg.com/three-globe/example/img/earth-water.png";

// ─── Types ────────────────────────────────────────────────────────────────────

interface GeoFeature {
  type: string;
  properties: { ISO_A2: string; ISO_A3: string; NAME: string };
  geometry: {
    type: "Polygon" | "MultiPolygon";
    coordinates: number[][][][];
  };
}

interface GeoJSON {
  features: GeoFeature[];
}

// ─── Point-in-polygon (ray-casting) ──────────────────────────────────────────

/**
 * Returns true if (px, py) is inside the polygon ring.
 * Ring is an array of [lng, lat] coordinate pairs.
 */
function pointInRing(px: number, py: number, ring: number[][]): boolean {
  let inside = false;
  const n = ring.length;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];
    const intersects =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi;
    if (intersects) inside = !inside;
  }
  return inside;
}

/**
 * Checks if (lng, lat) falls inside any polygon of the GeoJSON feature.
 */
function pointInFeature(
  lng: number,
  lat: number,
  feature: GeoFeature,
): boolean {
  const { type, coordinates } = feature.geometry;
  const polys = type === "Polygon" ? [coordinates] : coordinates;
  for (const poly of polys) {
    // poly[0] = outer ring, poly[1..] = holes
    if (poly.length === 0) continue;
    const outer = poly[0] as number[][];
    if (pointInRing(lng, lat, outer)) {
      // Check if inside a hole — if so, skip
      let inHole = false;
      for (let h = 1; h < poly.length; h++) {
        if (pointInRing(lng, lat, poly[h] as number[][])) {
          inHole = true;
          break;
        }
      }
      if (!inHole) return true;
    }
  }
  return false;
}

// ─── Globe line overlay ───────────────────────────────────────────────────────

function latLngToVec3(lat: number, lng: number, r: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -Math.sin(phi) * Math.cos(theta),
    Math.cos(phi),
    Math.sin(phi) * Math.sin(theta),
  ).multiplyScalar(r);
}

function drawCountryOverlay(
  feature: GeoFeature,
  scene: THREE.Scene,
  color: number,
): THREE.Line[] {
  const mat = new THREE.LineBasicMaterial({
    color,
    opacity: 0.85,
    transparent: true,
  });
  const polys =
    feature.geometry.type === "Polygon"
      ? [feature.geometry.coordinates]
      : feature.geometry.coordinates;

  const lines: THREE.Line[] = [];
  for (const poly of polys) {
    for (const ring of poly) {
      const points = (ring as number[][]).map(([lng, lat]) =>
        latLngToVec3(lat, lng, 1.001),
      );
      if (points.length < 3) continue;
      const geo = new THREE.BufferGeometry().setFromPoints(points);
      const line = new THREE.Line(geo, mat);
      scene.add(line);
      lines.push(line);
    }
  }
  return lines;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function Globe() {
  const mountRef = useRef<HTMLDivElement>(null);
  const { data: countries = [], isLoading } = useCountries();
  const updateStatus = useUpdateCountryStatus();
  const updateNotes = useUpdateCountryNotes();

  const [selected, setSelected] = useState<CountryPublic | null>(null);
  const [saving, setSaving] = useState(false);
  const [notesDraft, setNotesDraft] = useState("");
  const [notesSaved, setNotesSaved] = useState(false);

  // Keep mutable refs so Three.js callbacks always see fresh data
  const countriesRef = useRef<CountryPublic[]>([]);
  const geoFeaturesRef = useRef<GeoFeature[]>([]);

  useEffect(() => {
    countriesRef.current = countries;
  }, [countries]);

  // Sync notesDraft when selected country changes
  const selectedNotes = selected?.notes;
  useEffect(() => {
    setNotesDraft(selectedNotes ?? "");
    setNotesSaved(false);
  }, [selectedNotes]);

  const handleStatusUpdate = useCallback(
    async (iso: string, status: TravelStatus) => {
      setSaving(true);
      try {
        await updateStatus.mutateAsync({ iso, status });
        setSelected((prev) =>
          prev?.iso_alpha2 === iso
            ? { ...prev, status: status ?? undefined }
            : prev,
        );
      } finally {
        setSaving(false);
      }
    },
    [updateStatus],
  );

  const handleSaveNotes = useCallback(async () => {
    if (!selected) return;
    setSaving(true);
    try {
      await updateNotes.mutateAsync({
        iso: selected.iso_alpha3,
        notes: notesDraft,
      });
      setSelected((prev) =>
        prev?.iso_alpha3 === selected.iso_alpha3
          ? { ...prev, notes: notesDraft }
          : prev,
      );
      setNotesSaved(true);
      setTimeout(() => setNotesSaved(false), 2500);
    } finally {
      setSaving(false);
    }
  }, [selected, notesDraft, updateNotes]);

  useEffect(() => {
    if (isLoading || !mountRef.current) return;
    const el = mountRef.current;

    // ── Scene setup ──────────────────────────────────────────────────────────
    const W = el.clientWidth;
    const H = el.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 1000);
    camera.position.z = 2.5;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(W, H);
    renderer.setClearColor(0x000510, 1);
    el.appendChild(renderer.domElement);

    // ── Starfield ────────────────────────────────────────────────────────────
    const starVerts: number[] = [];
    for (let i = 0; i < 6000; i++) {
      const v = new THREE.Vector3()
        .randomDirection()
        .multiplyScalar(50 + Math.random() * 50);
      starVerts.push(v.x, v.y, v.z);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(starVerts, 3),
    );
    scene.add(
      new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({ color: 0xffffff, size: 0.07 }),
      ),
    );

    // ── Globe sphere ─────────────────────────────────────────────────────────
    const loader = new THREE.TextureLoader();
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1, 64, 64),
      new THREE.MeshPhongMaterial({
        map: loader.load(EARTH_TEXTURE),
        specularMap: loader.load(WATER_SPECULAR),
        specular: new THREE.Color(0x333333),
        shininess: 15,
      }),
    );
    scene.add(sphere);

    // ── Atmosphere glow ───────────────────────────────────────────────────────
    const atmo = new THREE.Mesh(
      new THREE.SphereGeometry(1.02, 64, 64),
      new THREE.MeshPhongMaterial({
        color: 0x4488ff,
        transparent: true,
        opacity: 0.07,
        side: THREE.FrontSide,
      }),
    );
    scene.add(atmo);

    // ── Lighting ──────────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xffffff, 1.2));
    const sun = new THREE.DirectionalLight(0xffffff, 1.5);
    sun.position.set(5, 3, 5);
    scene.add(sun);

    // ── Country overlays ─────────────────────────────────────────────────────
    const countryLineGroups: THREE.Line[] = [];
    fetch(GEOJSON_URL)
      .then((r) => r.json())
      .then((geo: GeoJSON) => {
        // Store features for polygon hit testing
        geoFeaturesRef.current = geo.features;

        const statusMap: Record<string, string> = {};
        for (const c of countriesRef.current) {
          if (c.status) statusMap[c.iso_alpha2] = c.status;
        }
        for (const f of geo.features) {
          const iso = f.properties.ISO_A2;
          const status = statusMap[iso];
          if (!status) continue;
          const color = STATUS_HEX[status] ?? 0x3b82f6;
          const lines = drawCountryOverlay(f, scene, color);
          for (const l of lines) countryLineGroups.push(l);
        }
      })
      .catch(() => {
        // GeoJSON fetch failed — globe still works, click falls back to proximity
      });

    // ── Render loop ───────────────────────────────────────────────────────────
    let rafId = 0;
    let isRendering = true;
    let autoRotate = true;
    let idleTimerId: ReturnType<typeof setTimeout> | null = null;

    const stopAutoRotate = () => {
      autoRotate = false;
      if (idleTimerId) clearTimeout(idleTimerId);
      idleTimerId = setTimeout(() => {
        autoRotate = true;
      }, 10000);
    };

    const render = () => {
      if (!isRendering) return;
      rafId = requestAnimationFrame(render);
      if (autoRotate) {
        sphere.rotation.y += 0.003;
        atmo.rotation.y = sphere.rotation.y;
      }
      renderer.render(scene, camera);
    };
    render();

    // ── Interaction state ────────────────────────────────────────────────────
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };
    let mouseDownPos = { x: 0, y: 0 };

    // ── Mouse ─────────────────────────────────────────────────────────────────
    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
      mouseDownPos = { x: e.clientX, y: e.clientY };
      stopAutoRotate();
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;
      sphere.rotation.y += dx * 0.005;
      sphere.rotation.x += dy * 0.005;
      atmo.rotation.y = sphere.rotation.y;
      atmo.rotation.x = sphere.rotation.x;
      prevMouse = { x: e.clientX, y: e.clientY };
      stopAutoRotate();
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      camera.position.z = Math.max(
        1.5,
        Math.min(5, camera.position.z + e.deltaY * 0.002),
      );
      stopAutoRotate();
    };

    // ── Click → country selection (polygon-based) ─────────────────────────────
    const raycaster = new THREE.Raycaster();
    const mouse2d = new THREE.Vector2();

    const onClick = (e: MouseEvent) => {
      const moveDist = Math.hypot(
        e.clientX - mouseDownPos.x,
        e.clientY - mouseDownPos.y,
      );
      if (moveDist > 5) return; // dragged, not clicked

      const rect = el.getBoundingClientRect();
      mouse2d.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse2d.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse2d, camera);

      const hits = raycaster.intersectObject(sphere);
      if (hits.length === 0) return;

      // Convert hit point → lat/lng accounting for sphere rotation
      const local = hits[0].point
        .clone()
        .applyEuler(
          new THREE.Euler(-sphere.rotation.x, -sphere.rotation.y, 0, "YXZ"),
        );
      local.normalize();
      const lat =
        Math.asin(Math.max(-1, Math.min(1, local.y))) * (180 / Math.PI);
      // atan2 convention: x = -sin(phi)*cos(theta), z = sin(phi)*sin(theta)
      // → theta = atan2(z, -x), then lng = theta*(180/PI) - 180 … but
      // original code uses atan2(x, z) which produces -180..180 correctly
      const lng = Math.atan2(local.x, local.z) * (180 / Math.PI);

      // ── Polygon hit test ──────────────────────────────────────────────────
      const features = geoFeaturesRef.current;
      let foundFeature: GeoFeature | null = null;

      if (features.length > 0) {
        for (const f of features) {
          if (pointInFeature(lng, lat, f)) {
            foundFeature = f;
            break;
          }
        }
      }

      if (foundFeature) {
        // Match feature → CountryPublic via ISO_A3 (primary) or ISO_A2 fallback
        const isoA3 = foundFeature.properties.ISO_A3;
        const isoA2 = foundFeature.properties.ISO_A2;
        const match =
          countriesRef.current.find((c) => c.iso_alpha3 === isoA3) ??
          countriesRef.current.find((c) => c.iso_alpha2 === isoA2) ??
          null;
        if (match) setSelected(match);
      } else {
        // Fallback: proximity to capital (handles edge cases / low-res GeoJSON gaps)
        let best: CountryPublic | null = null;
        let bestDist = Number.POSITIVE_INFINITY;
        for (const c of countriesRef.current) {
          if (c.capital_lat == null || c.capital_lng == null) continue;
          const d = Math.hypot(c.capital_lat - lat, c.capital_lng - lng);
          if (d < bestDist) {
            bestDist = d;
            best = c;
          }
        }
        if (bestDist < 10 && best) setSelected(best);
      }
    };

    // ── Touch support ─────────────────────────────────────────────────────────
    let prevTouch = { x: 0, y: 0 };
    let touchDownPos = { x: 0, y: 0 };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      prevTouch = { x: t.clientX, y: t.clientY };
      touchDownPos = { x: t.clientX, y: t.clientY };
      stopAutoRotate();
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      e.preventDefault();
      const t = e.touches[0];
      const dx = t.clientX - prevTouch.x;
      const dy = t.clientY - prevTouch.y;
      sphere.rotation.y += dx * 0.005;
      sphere.rotation.x += dy * 0.005;
      atmo.rotation.y = sphere.rotation.y;
      atmo.rotation.x = sphere.rotation.x;
      prevTouch = { x: t.clientX, y: t.clientY };
      stopAutoRotate();
    };

    const onTouchEnd = (e: TouchEvent) => {
      // Treat short-distance touch as a tap → trigger onClick
      if (e.changedTouches.length !== 1) return;
      const t = e.changedTouches[0];
      const dist = Math.hypot(
        t.clientX - touchDownPos.x,
        t.clientY - touchDownPos.y,
      );
      if (dist < 10) {
        onClick(
          new MouseEvent("click", { clientX: t.clientX, clientY: t.clientY }),
        );
      }
    };

    // ── Resize ────────────────────────────────────────────────────────────────
    const onResize = () => {
      const W2 = el.clientWidth;
      const H2 = el.clientHeight;
      camera.aspect = W2 / H2;
      camera.updateProjectionMatrix();
      renderer.setSize(W2, H2);
    };

    el.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("click", onClick);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      isRendering = false;
      cancelAnimationFrame(rafId);
      if (idleTimerId) clearTimeout(idleTimerId);

      el.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("click", onClick);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("resize", onResize);

      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);

      for (const l of countryLineGroups) {
        l.geometry.dispose();
        (l.material as THREE.Material).dispose();
        scene.remove(l);
      }
    };
  }, [isLoading]);

  // ─── UI ────────────────────────────────────────────────────────────────────

  const selectedStatus = (selected?.status as TravelStatus) ?? null;

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-[#000510]"
      data-ocid="globe-page"
    >
      {/* Three.js mount target */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            <p className="text-sm text-muted-foreground">Loading globe…</p>
          </div>
        </div>
      )}

      {/* Legend — bottom left */}
      <div
        className="absolute bottom-6 left-6 z-10 rounded-xl border border-border/40 backdrop-blur-md px-4 py-3 flex flex-col gap-2"
        style={{ background: "rgba(10,14,28,0.88)" }}
        data-ocid="globe-legend"
      >
        {Object.entries(STATUS_CSS).map(([status, color]) => (
          <div key={status} className="flex items-center gap-2.5">
            <span
              className="w-3 h-3 rounded-sm flex-shrink-0"
              style={{ backgroundColor: color }}
            />
            <span className="text-xs text-muted-foreground capitalize">
              {STATUS_LABELS[status]}
            </span>
          </div>
        ))}
        <p className="text-[11px] text-muted-foreground/50 mt-1 border-t border-border/30 pt-2">
          Click a country to mark it
        </p>
      </div>

      {/* Country detail panel — top right */}
      {selected && (
        <div
          className="absolute top-4 right-4 z-20 w-80 rounded-2xl border border-border/40 backdrop-blur-md overflow-hidden flex flex-col max-h-[calc(100vh-2rem)]"
          style={{ background: "rgba(10,14,28,0.95)" }}
          data-ocid="globe-country-panel"
        >
          {/* Header */}
          <div className="flex items-start justify-between p-5 pb-3 flex-shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-3xl leading-none select-none flex-shrink-0">
                {selected.flag_emoji}
              </span>
              <div className="min-w-0">
                <h3 className="font-display font-semibold text-base text-foreground leading-tight truncate">
                  {selected.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {selected.continent}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="flex-shrink-0 ml-2 w-7 h-7 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-smooth"
              aria-label="Close panel"
              data-ocid="globe-panel-close"
            >
              ✕
            </button>
          </div>

          {/* Capital */}
          {selected.capital_city && (
            <div className="px-5 pb-3 flex-shrink-0">
              <span className="text-xs text-muted-foreground">Capital: </span>
              <span className="text-xs font-medium text-foreground">
                {selected.capital_city}
              </span>
            </div>
          )}

          {/* Current status badge */}
          {selectedStatus && (
            <div className="px-5 pb-3 flex-shrink-0">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border status-${selectedStatus}`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full dot-${selectedStatus}`}
                />
                {STATUS_LABELS[selectedStatus]}
              </span>
            </div>
          )}

          {/* Status buttons */}
          <div className="px-5 flex-shrink-0">
            <p className="text-[11px] text-muted-foreground/60 mb-2">
              Mark as:
            </p>
            <div className="grid grid-cols-2 gap-2 pb-4">
              {(["visited", "lived", "wishlist"] as const).map((s) => {
                const active = selectedStatus === s;
                return (
                  <button
                    type="button"
                    key={s}
                    onClick={() =>
                      handleStatusUpdate(selected.iso_alpha2, active ? null : s)
                    }
                    disabled={saving}
                    data-ocid={`globe-status-${s}`}
                    className={[
                      "px-3 py-2 rounded-lg text-xs font-medium capitalize border transition-smooth",
                      active
                        ? `status-${s}`
                        : "border-border/40 text-muted-foreground hover:border-border hover:text-foreground",
                      saving ? "opacity-50 cursor-wait" : "cursor-pointer",
                    ].join(" ")}
                  >
                    {STATUS_LABELS[s]}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleStatusUpdate(selected.iso_alpha2, null)}
                disabled={saving || !selectedStatus}
                data-ocid="globe-status-clear"
                className={[
                  "px-3 py-2 rounded-lg text-xs font-medium border transition-smooth",
                  !selectedStatus
                    ? "border-border/20 text-muted-foreground/30 cursor-not-allowed"
                    : "border-border/40 text-muted-foreground hover:border-destructive/50 hover:text-destructive",
                  saving ? "opacity-50 cursor-wait" : "",
                ].join(" ")}
              >
                Clear
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border/30 mx-5 flex-shrink-0" />

          {/* Notes section */}
          <div className="px-5 py-4 flex flex-col gap-2 flex-1 min-h-0">
            <label
              htmlFor="country-notes"
              className="text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wide"
            >
              Notes
            </label>
            <textarea
              id="country-notes"
              value={notesDraft}
              onChange={(e) => setNotesDraft(e.target.value)}
              placeholder="Add personal notes about this country…"
              rows={4}
              data-ocid="globe-notes-input"
              className="w-full resize-none rounded-lg border border-border/40 bg-muted/20 px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-smooth"
            />
            <button
              type="button"
              onClick={handleSaveNotes}
              disabled={saving || notesDraft === (selected?.notes ?? "")}
              data-ocid="globe-notes-save"
              className={[
                "self-end px-4 py-1.5 rounded-lg text-xs font-medium border transition-smooth",
                notesSaved
                  ? "border-green-500/40 text-green-400 bg-green-500/10"
                  : saving || notesDraft === (selected?.notes ?? "")
                    ? "border-border/20 text-muted-foreground/30 cursor-not-allowed"
                    : "border-primary/40 text-primary hover:bg-primary/10 cursor-pointer",
              ].join(" ")}
            >
              {notesSaved ? "✓ Saved" : "Save notes"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
