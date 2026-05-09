import type { USStatePublic } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useStateTrips,
  useStates,
  useUpdateStateNotes,
  useUpdateStateStatus,
} from "@/lib/backend-client";
import { STATUS_LABELS, TRAVEL_STATUSES, type TravelStatus } from "@/types";
import { CalendarDays, MapPin, Save, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── US States SVG path data (Albers USA projection, viewBox 0 0 960 600) ─────
// Standard D3 Albers USA simplified paths for all 50 states
const STATE_PATHS: Record<string, string> = {
  AL: "M 561 480 L 556 480 L 546 481 L 537 482 L 535 497 L 533 512 L 530 518 L 525 524 L 524 530 L 524 537 L 528 540 L 534 543 L 545 543 L 548 541 L 557 531 L 564 519 L 566 507 L 564 495 Z",
  AK: "M 120 520 L 110 515 L 98 516 L 88 522 L 84 533 L 89 543 L 100 547 L 113 545 L 122 538 L 125 527 Z M 175 505 L 164 501 L 153 505 L 149 515 L 154 524 L 166 527 L 176 521 Z M 60 545 L 50 542 L 45 549 L 49 557 L 59 559 L 66 553 Z M 220 494 L 208 490 L 197 494 L 194 504 L 200 513 L 213 515 L 222 508 Z M 255 483 L 243 480 L 233 484 L 231 494 L 238 502 L 250 504 L 257 497 Z",
  AZ: "M 173 417 L 169 432 L 165 447 L 162 462 L 159 477 L 155 492 L 152 507 L 148 522 L 238 522 L 264 522 L 264 476 L 264 449 L 264 417 Z",
  AR: "M 508 396 L 507 409 L 504 422 L 501 435 L 499 448 L 499 461 L 559 461 L 564 461 L 571 454 L 575 458 L 578 453 L 580 447 L 579 441 L 579 436 L 571 426 L 568 419 L 566 412 L 565 405 L 508 405 Z",
  CA: "M 100 338 L 92 346 L 83 354 L 75 363 L 68 373 L 62 383 L 57 394 L 54 406 L 53 418 L 54 430 L 57 442 L 63 453 L 71 463 L 80 472 L 91 479 L 103 484 L 115 486 L 127 485 L 138 481 L 148 474 L 155 464 L 159 453 L 162 442 L 162 430 L 162 418 L 162 406 L 164 394 L 167 382 L 171 371 L 173 361 L 171 352 L 165 343 L 158 335 L 150 328 L 142 322 L 133 317 L 124 312 L 115 308 L 106 306 Z",
  CO: "M 264 385 L 264 417 L 264 449 L 362 449 L 403 449 L 403 385 Z",
  CT: "M 826 265 L 820 278 L 818 290 L 838 294 L 848 284 L 851 272 L 842 267 Z",
  DE: "M 802 292 L 798 302 L 797 313 L 803 314 L 813 310 L 819 302 L 820 292 L 813 291 Z",
  FL: "M 637 499 L 631 492 L 623 486 L 614 480 L 605 475 L 597 470 L 590 467 L 584 465 L 578 466 L 573 469 L 571 474 L 571 480 L 573 487 L 577 493 L 583 499 L 590 504 L 598 507 L 606 510 L 613 513 L 619 517 L 624 522 L 626 529 L 625 536 L 623 543 L 620 550 L 617 557 L 648 506 L 653 496 L 656 487 L 651 492 L 646 498 Z",
  GA: "M 639 499 L 646 487 L 648 475 L 647 463 L 644 451 L 640 439 L 634 428 L 627 418 L 620 409 L 582 409 L 577 416 L 574 424 L 572 432 L 572 445 L 573 458 L 573 469 L 578 466 L 584 465 L 590 467 L 597 470 L 605 475 L 614 480 L 623 486 L 631 492 L 637 499 Z",
  HI: "M 210 580 L 204 576 L 197 577 L 194 583 L 198 590 L 204 592 L 211 588 Z M 242 574 L 235 570 L 228 572 L 225 578 L 230 585 L 237 587 L 243 582 Z M 268 567 L 261 563 L 254 565 L 252 572 L 257 578 L 264 580 L 270 575 Z M 294 559 L 287 555 L 280 558 L 278 565 L 283 571 L 291 573 L 297 568 Z M 320 551 L 311 547 L 303 550 L 301 557 L 306 564 L 315 566 L 322 561 Z",
  ID: "M 196 253 L 194 263 L 191 273 L 188 283 L 185 293 L 183 303 L 182 313 L 181 323 L 181 333 L 219 333 L 257 333 L 261 326 L 267 320 L 274 315 L 281 311 L 276 295 L 270 279 L 263 263 L 256 247 L 249 231 L 242 232 L 234 237 L 224 242 L 215 243 L 206 242 Z",
  IL: "M 560 307 L 554 313 L 547 319 L 539 325 L 532 331 L 526 338 L 523 345 L 523 352 L 525 359 L 529 365 L 527 372 L 523 379 L 521 386 L 523 393 L 528 399 L 531 406 L 530 413 L 566 411 L 568 417 L 571 426 L 579 436 L 579 441 L 588 434 L 589 424 L 588 414 L 585 404 L 580 395 L 574 387 L 568 380 L 565 373 L 564 366 L 565 359 L 568 352 L 568 345 L 566 338 L 562 332 L 560 325 L 560 318 Z",
  IN: "M 591 316 L 586 321 L 578 325 L 570 327 L 564 307 L 560 318 L 560 325 L 562 332 L 566 338 L 568 345 L 568 352 L 565 359 L 564 366 L 565 373 L 568 380 L 574 387 L 580 395 L 585 404 L 588 414 L 589 424 L 588 434 L 610 434 L 616 422 L 618 410 L 617 398 L 614 387 L 608 376 L 601 366 L 593 356 L 589 347 L 589 338 L 591 329 Z",
  IA: "M 498 303 L 493 311 L 488 318 L 484 327 L 483 336 L 483 345 L 486 354 L 491 362 L 497 369 L 503 375 L 532 375 L 527 372 L 529 365 L 525 359 L 523 352 L 523 345 L 526 338 L 532 331 L 539 325 L 547 319 L 554 313 L 560 307 L 560 295 L 504 295 Z",
  KS: "M 403 385 L 403 419 L 403 449 L 508 449 L 508 385 Z",
  KY: "M 619 346 L 611 353 L 602 357 L 593 360 L 584 360 L 578 376 L 584 382 L 588 392 L 614 392 L 644 392 L 668 392 L 671 383 L 672 374 L 668 365 L 661 358 L 654 351 L 646 346 L 637 342 Z",
  LA: "M 508 461 L 505 468 L 501 477 L 496 486 L 490 495 L 485 503 L 480 511 L 488 511 L 498 511 L 508 511 L 518 511 L 527 511 L 534 505 L 539 498 L 541 490 L 542 482 L 559 482 L 556 470 L 550 491 L 541 491 L 537 487 L 533 484 L 529 482 L 524 482 L 524 475 L 524 468 L 525 461 L 508 461 Z",
  ME: "M 886 211 L 879 220 L 873 230 L 868 240 L 864 250 L 862 261 L 862 271 L 863 281 L 916 265 L 922 250 L 921 236 L 914 224 L 903 215 Z",
  MD: "M 779 309 L 774 317 L 771 326 L 769 335 L 769 343 L 769 351 L 804 351 L 809 343 L 812 334 L 813 325 L 811 316 L 796 291 L 790 312 L 793 303 Z",
  MA: "M 844 252 L 839 257 L 833 262 L 827 266 L 820 269 L 823 265 L 838 265 L 847 270 L 862 271 L 862 261 L 864 251 L 861 246 Z",
  MI: "M 600 227 L 593 235 L 586 243 L 579 250 L 572 257 L 568 265 L 566 273 L 567 281 L 571 289 L 577 296 L 585 302 L 591 316 L 589 329 L 589 338 L 589 347 L 593 356 L 601 366 L 608 376 L 614 387 L 617 398 L 629 316 L 637 309 L 645 303 L 652 297 L 658 290 L 660 282 L 659 274 L 655 267 L 650 260 L 643 254 L 635 249 L 626 245 L 617 242 L 608 240 Z",
  MN: "M 498 237 L 492 244 L 486 252 L 482 261 L 480 270 L 480 279 L 481 288 L 484 295 L 498 303 L 504 295 L 560 295 L 560 265 L 560 237 L 529 237 Z",
  MS: "M 530 461 L 530 469 L 529 477 L 528 486 L 527 495 L 527 504 L 528 512 L 531 518 L 537 521 L 543 523 L 554 522 L 557 519 L 565 508 L 570 495 L 572 482 L 572 469 L 571 456 L 561 455 Z",
  MO: "M 508 385 L 508 419 L 508 449 L 508 461 L 524 461 L 524 468 L 524 475 L 524 482 L 529 482 L 533 484 L 537 487 L 541 491 L 550 491 L 545 479 L 559 479 L 530 413 L 531 406 L 528 399 L 523 393 L 521 386 L 523 379 L 527 372 L 529 365 L 503 375 L 497 369 L 491 362 L 486 354 L 483 345 L 508 385 Z",
  MT: "M 196 253 L 203 242 L 211 237 L 220 232 L 228 228 L 235 224 L 242 225 L 249 231 L 256 247 L 263 263 L 270 279 L 276 295 L 281 311 L 374 311 L 374 253 Z",
  NE: "M 360 337 L 360 372 L 360 385 L 403 385 L 508 385 L 508 375 L 503 375 L 497 369 L 491 362 L 486 354 L 483 345 L 483 336 L 484 327 L 360 327 Z",
  NV: "M 162 418 L 162 430 L 162 442 L 162 454 L 165 465 L 168 476 L 168 487 L 168 498 L 168 509 L 170 520 L 173 531 L 200 502 L 217 494 L 234 487 L 252 480 L 264 476 L 264 449 L 264 417 L 264 385 L 214 355 Z",
  NH: "M 843 222 L 839 230 L 835 239 L 832 248 L 830 257 L 831 265 L 832 273 L 844 273 L 851 263 L 854 254 L 856 245 L 856 236 L 854 228 L 850 222 Z",
  NJ: "M 793 282 L 787 291 L 782 300 L 779 309 L 793 303 L 790 312 L 796 291 L 800 285 L 797 279 Z",
  NM: "M 264 417 L 264 449 L 264 476 L 264 522 L 362 522 L 362 449 L 362 417 L 362 405 Z",
  NY: "M 792 278 L 786 271 L 780 264 L 773 258 L 766 253 L 759 248 L 751 244 L 743 241 L 735 239 L 727 239 L 719 240 L 712 243 L 705 248 L 700 255 L 698 263 L 699 271 L 703 279 L 709 286 L 718 286 L 743 266 L 784 288 L 789 279 Z",
  NC: "M 700 388 L 694 381 L 687 375 L 679 370 L 671 365 L 662 361 L 668 392 L 671 383 L 672 374 L 751 392 L 769 392 L 770 382 L 769 373 L 763 366 L 756 360 L 748 355 L 739 351 L 730 348 L 721 347 L 712 348 L 703 351 L 696 357 L 701 365 Z",
  ND: "M 374 237 L 374 253 L 374 311 L 484 284 L 487 274 L 490 264 L 494 254 L 498 245 L 498 237 L 436 237 Z",
  OH: "M 650 299 L 644 306 L 638 313 L 632 320 L 628 328 L 625 336 L 625 344 L 627 352 L 629 360 L 632 368 L 636 376 L 640 384 L 644 392 L 648 395 L 652 387 L 655 380 L 658 374 L 663 369 L 668 365 L 671 359 L 673 353 L 674 347 L 674 341 L 673 335 L 671 329 L 668 323 L 664 318 L 660 313 L 657 307 L 655 301 Z",
  OK: "M 362 449 L 362 491 L 362 533 L 403 533 L 508 533 L 508 519 L 508 505 L 508 491 L 508 477 L 508 463 L 508 449 Z",
  OR: "M 87 253 L 85 263 L 83 273 L 81 283 L 80 293 L 79 303 L 79 313 L 80 323 L 82 333 L 87 343 L 95 350 L 100 339 L 106 328 L 112 317 L 118 307 L 124 297 L 130 287 L 136 278 L 142 269 L 148 261 L 155 253 L 162 246 L 165 238 L 163 229 L 157 222 L 150 216 L 143 210 L 135 205 L 127 201 L 119 197 L 111 196 L 103 196 Z",
  PA: "M 714 285 L 703 279 L 699 271 L 698 263 L 701 272 L 705 280 L 710 287 L 700 299 L 697 311 L 698 323 L 703 334 L 711 343 L 740 309 L 746 302 L 752 295 L 758 289 L 765 284 L 773 279 L 780 274 L 784 268 L 784 288 L 743 266 Z",
  RI: "M 851 271 L 847 281 L 845 291 L 856 293 L 861 283 L 862 273 Z",
  SC: "M 702 389 L 697 376 L 692 363 L 689 350 L 686 337 L 684 324 L 698 323 L 703 334 L 711 343 L 644 392 L 668 392 L 671 383 L 672 374 L 700 388 Z",
  SD: "M 281 311 L 274 315 L 267 320 L 261 326 L 257 333 L 257 341 L 360 341 L 360 327 L 360 311 L 374 311 L 281 311 Z",
  TN: "M 578 376 L 574 388 L 566 394 L 558 399 L 546 402 L 530 413 L 559 479 L 561 455 L 571 456 L 572 469 L 579 470 L 583 465 L 585 459 L 586 453 L 585 447 L 584 441 L 591 434 L 588 434 L 588 424 L 589 414 L 588 404 L 584 382 L 578 376 Z",
  TX: "M 264 449 L 264 476 L 264 522 L 362 522 L 508 522 L 508 505 L 508 491 L 508 477 L 508 533 L 467 552 L 455 562 L 446 574 L 442 588 L 443 602 L 448 615 L 376 549 L 338 506 L 294 484 L 264 522 Z",
  UT: "M 196 333 L 196 375 L 196 417 L 264 417 L 264 385 L 264 353 L 264 321 L 264 313 L 262 305 L 259 297 L 257 289 L 257 333 Z",
  VT: "M 826 215 L 821 225 L 816 235 L 813 245 L 812 255 L 813 265 L 815 273 L 830 273 L 832 264 L 833 254 L 835 245 L 839 236 L 843 228 L 841 220 Z",
  VA: "M 709 344 L 703 334 L 698 323 L 684 324 L 686 337 L 689 350 L 692 363 L 697 376 L 702 389 L 700 388 L 668 392 L 644 392 L 640 384 L 636 376 L 640 376 L 648 365 L 655 356 L 660 348 L 662 340 L 662 332 L 662 324 L 664 316 L 664 308 L 657 302 L 660 307 L 662 313 L 664 318 L 668 323 L 671 329 L 673 335 L 674 341 L 674 347 L 671 359 L 668 365 L 668 356 L 664 347 L 660 339 L 659 332 L 661 325 L 664 317 L 666 309 L 665 301 L 661 294 L 655 288 L 648 283 L 641 279 L 634 276 L 626 274 L 617 273 L 608 274 L 600 276 L 591 279 L 583 283 L 576 288 L 570 294 L 566 301 L 564 308 L 564 307 L 570 327 L 578 325 L 586 321 L 591 316 L 600 308 L 608 302 L 617 297 L 626 294 L 636 292 L 646 292 L 655 294 L 664 298 Z",
  WA: "M 88 195 L 97 202 L 107 208 L 117 213 L 127 218 L 136 222 L 145 224 L 154 224 L 163 222 L 171 218 L 178 212 L 184 205 L 188 198 L 190 191 L 183 198 L 173 213 L 162 221 L 150 228 L 139 232 L 128 235 L 118 236 L 108 235 L 98 232 L 89 227 L 82 220 L 76 212 L 72 204 L 70 196 Z",
  WV: "M 681 315 L 675 309 L 668 304 L 661 300 L 655 297 L 648 295 L 641 293 L 634 293 L 626 294 L 617 297 L 608 302 L 600 308 L 591 314 L 591 316 L 585 302 L 577 296 L 571 289 L 567 281 L 566 273 L 568 265 L 600 227 L 608 240 L 617 242 L 626 245 L 635 249 L 643 254 L 650 260 L 655 267 L 659 274 L 660 282 L 658 290 L 652 297 L 645 303 L 637 309 L 629 316 L 627 324 L 627 332 L 629 340 L 632 348 L 636 356 L 640 364 L 644 372 L 648 380 L 648 388 L 644 392 L 636 376 L 632 368 L 629 360 L 627 352 L 625 344 L 625 336 L 628 328 L 632 320 L 638 313 L 644 306 L 650 299 L 655 294 L 661 294 L 666 301 L 668 309 L 668 318 L 665 326 L 661 332 L 659 340 L 660 348 L 664 356 L 668 364 L 668 372 L 665 379 L 661 385 L 656 390 L 650 394 Z",
  WI: "M 560 237 L 560 265 L 560 295 L 554 313 L 560 307 L 564 307 L 568 307 L 572 309 L 576 313 L 580 319 L 584 326 L 587 333 L 589 340 L 589 338 L 591 329 L 591 316 L 585 302 L 577 296 L 571 289 L 567 281 L 566 273 L 568 265 L 572 257 L 579 250 L 586 243 L 593 235 L 600 227 L 582 224 L 567 224 L 553 224 Z",
  WY: "M 264 313 L 264 349 L 264 385 L 360 385 L 360 349 L 360 313 L 360 283 L 281 283 L 257 283 Z",
};

const STATE_NAMES: Record<string, string> = {
  AL: "Alabama",
  AK: "Alaska",
  AZ: "Arizona",
  AR: "Arkansas",
  CA: "California",
  CO: "Colorado",
  CT: "Connecticut",
  DE: "Delaware",
  FL: "Florida",
  GA: "Georgia",
  HI: "Hawaii",
  ID: "Idaho",
  IL: "Illinois",
  IN: "Indiana",
  IA: "Iowa",
  KS: "Kansas",
  KY: "Kentucky",
  LA: "Louisiana",
  ME: "Maine",
  MD: "Maryland",
  MA: "Massachusetts",
  MI: "Michigan",
  MN: "Minnesota",
  MS: "Mississippi",
  MO: "Missouri",
  MT: "Montana",
  NE: "Nebraska",
  NV: "Nevada",
  NH: "New Hampshire",
  NJ: "New Jersey",
  NM: "New Mexico",
  NY: "New York",
  NC: "North Carolina",
  ND: "North Dakota",
  OH: "Ohio",
  OK: "Oklahoma",
  OR: "Oregon",
  PA: "Pennsylvania",
  RI: "Rhode Island",
  SC: "South Carolina",
  SD: "South Dakota",
  TN: "Tennessee",
  TX: "Texas",
  UT: "Utah",
  VT: "Vermont",
  VA: "Virginia",
  WA: "Washington",
  WV: "West Virginia",
  WI: "Wisconsin",
  WY: "Wyoming",
};

// Approximate label centroids per state (x, y)
const STATE_CENTROIDS: Record<string, [number, number]> = {
  AL: [550, 500],
  AK: [104, 530],
  AZ: [210, 468],
  AR: [535, 428],
  CA: [109, 415],
  CO: [333, 420],
  CT: [835, 280],
  DE: [808, 303],
  FL: [607, 510],
  GA: [614, 453],
  ID: [222, 293],
  IL: [553, 385],
  IN: [576, 375],
  IA: [508, 335],
  KS: [455, 415],
  KY: [620, 370],
  LA: [520, 487],
  ME: [882, 248],
  MD: [791, 330],
  MA: [843, 259],
  MI: [597, 280],
  MN: [510, 268],
  MS: [546, 488],
  MO: [528, 430],
  MT: [285, 280],
  NE: [435, 360],
  NV: [200, 450],
  NH: [843, 248],
  NJ: [796, 297],
  NM: [313, 468],
  NY: [748, 260],
  NC: [722, 370],
  ND: [430, 272],
  OH: [644, 343],
  OK: [435, 491],
  OR: [130, 298],
  PA: [740, 295],
  RI: [853, 282],
  SC: [697, 355],
  SD: [320, 325],
  TN: [572, 410],
  TX: [390, 516],
  UT: [230, 385],
  VT: [828, 244],
  VA: [680, 330],
  WA: [130, 215],
  WV: [658, 333],
  WI: [557, 265],
  WY: [312, 350],
};

// ─── Color helpers ─────────────────────────────────────────────────────────────

function getStatusFill(
  status: string | null | undefined,
  isHighlighted: boolean,
): string {
  const alpha = isHighlighted ? "0.9" : "0.7";
  if (status === "visited") return `oklch(0.58 0.19 257 / ${alpha})`;
  if (status === "lived") return `oklch(0.68 0.22 55 / ${alpha})`;
  if (status === "wishlist") return `oklch(0.60 0.18 152 / ${alpha})`;
  return isHighlighted
    ? "oklch(0.32 0.02 265 / 0.9)"
    : "oklch(0.22 0.018 265 / 0.6)";
}

function getStatusStroke(
  status: string | null | undefined,
  isSelected: boolean,
): string {
  if (isSelected) return "oklch(0.92 0.01 0)";
  if (status === "visited") return "oklch(0.70 0.19 257)";
  if (status === "lived") return "oklch(0.78 0.22 55)";
  if (status === "wishlist") return "oklch(0.70 0.18 152)";
  return "oklch(0.38 0.02 265)";
}

// ─── State detail panel sub-components ───────────────────────────────────────

function formatDateRange(start?: string, end?: string): string {
  if (!start) return "Unknown date";
  const s = new Date(start).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  if (!end) return s;
  const e = new Date(end).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return `${s} – ${e}`;
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function StatesMap() {
  const { data: states = [], isLoading } = useStates();
  const updateStatus = useUpdateStateStatus();
  const updateNotes = useUpdateStateNotes();

  const [selected, setSelected] = useState<USStatePublic | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [localNotes, setLocalNotes] = useState("");
  const [notesSaved, setNotesSaved] = useState(false);
  const notesTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { data: stateTrips = [], isLoading: tripsLoading } = useStateTrips(
    selected?.abbreviation ?? null,
  );

  const statusMap = Object.fromEntries(states.map((s) => [s.abbreviation, s]));

  const counts = states.reduce(
    (acc, s) => {
      if (s.status === "visited") acc.visited++;
      else if (s.status === "lived") acc.lived++;
      else if (s.status === "wishlist") acc.wishlist++;
      return acc;
    },
    { visited: 0, lived: 0, wishlist: 0 },
  );

  const selectedAbbr = selected?.abbreviation ?? null;
  // Sync notes when selected state changes
  useEffect(() => {
    if (selectedAbbr) {
      const fresh = statusMap[selectedAbbr];
      setLocalNotes(fresh?.notes ?? "");
      setNotesSaved(false);
    }
  }, [selectedAbbr, statusMap]);

  function handleStateClick(abbr: string) {
    const state =
      statusMap[abbr] ??
      ({
        abbreviation: abbr,
        name: STATE_NAMES[abbr] ?? abbr,
        status: undefined,
        notes: "",
      } as USStatePublic);
    setSelected(state);
    setLocalNotes(state.notes ?? "");
    setNotesSaved(false);
  }

  function handleStatusUpdate(status: TravelStatus) {
    if (!selected) return;
    updateStatus.mutate(
      { abbr: selected.abbreviation, status },
      {
        onSuccess: () => {
          setSelected((prev) =>
            prev ? { ...prev, status: status ?? undefined } : null,
          );
        },
      },
    );
  }

  function handleSaveNotes() {
    if (!selected) return;
    if (notesTimeoutRef.current) clearTimeout(notesTimeoutRef.current);
    updateNotes.mutate(
      { abbr: selected.abbreviation, notes: localNotes },
      {
        onSuccess: () => {
          setNotesSaved(true);
          notesTimeoutRef.current = setTimeout(
            () => setNotesSaved(false),
            2500,
          );
        },
      },
    );
  }

  return (
    <div className="h-full flex flex-col bg-background" data-ocid="states-page">
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-card shrink-0">
        <div>
          <h1 className="font-display text-xl font-semibold text-foreground">
            US States
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Track every state you've explored
          </p>
        </div>
        <div className="flex items-center gap-4">
          {[
            { label: "Visited", count: counts.visited, cls: "dot-visited" },
            { label: "Lived", count: counts.lived, cls: "dot-lived" },
            { label: "Wishlist", count: counts.wishlist, cls: "dot-wishlist" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${s.cls}`} />
              <span className="text-foreground font-semibold tabular-nums">
                {s.count}
              </span>
              <span className="text-muted-foreground text-sm">{s.label}</span>
            </div>
          ))}
          <div className="text-muted-foreground text-sm pl-2 border-l border-border">
            <span className="text-foreground font-semibold">
              {counts.visited + counts.lived}
            </span>{" "}
            / 50 states
          </div>
        </div>
      </div>

      {/* ── Map + Panel ────────────────────────────────────────── */}
      <div className="flex-1 flex min-h-0 relative">
        {/* SVG Map */}
        <div className="flex-1 flex items-center justify-center p-6 min-w-0 overflow-hidden">
          {isLoading ? (
            <div className="flex flex-col items-center gap-4 w-full max-w-3xl">
              <Skeleton className="w-full h-[380px] rounded-xl" />
              <p className="text-muted-foreground text-sm">Loading map…</p>
            </div>
          ) : (
            <svg
              viewBox="0 0 960 620"
              role="img"
              aria-label="Map of the United States"
              className="w-full drop-shadow-xl"
              style={{ maxWidth: "920px", maxHeight: "88vh" }}
            >
              <title>Map of the United States</title>
              {/* Ocean background */}
              <rect
                width="960"
                height="620"
                fill="oklch(0.10 0.015 265)"
                rx="14"
              />

              {/* State paths */}
              {Object.entries(STATE_PATHS).map(([abbr, d]) => {
                const state = statusMap[abbr];
                const status = state?.status ?? null;
                const isHov = hovered === abbr;
                const isSel = selected?.abbreviation === abbr;
                return (
                  <path
                    key={abbr}
                    data-abbr={abbr}
                    data-ocid={`state-path-${abbr.toLowerCase()}`}
                    d={d}
                    fill={getStatusFill(status, isHov || isSel)}
                    stroke={getStatusStroke(status, isSel)}
                    strokeWidth={isSel ? 1.8 : 0.8}
                    strokeLinejoin="round"
                    style={{ cursor: "pointer", transition: "fill 0.12s ease" }}
                    onMouseEnter={() => setHovered(abbr)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => handleStateClick(abbr)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ")
                        handleStateClick(abbr);
                    }}
                    tabIndex={0}
                    aria-label={STATE_NAMES[abbr]}
                  />
                );
              })}

              {/* State abbreviation labels for larger states */}
              {Object.entries(STATE_CENTROIDS).map(([abbr, [cx, cy]]) => {
                const state = statusMap[abbr];
                const status = state?.status ?? null;
                return (
                  <text
                    key={`lbl-${abbr}`}
                    x={cx}
                    y={cy}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="8"
                    fontWeight="700"
                    fontFamily="sans-serif"
                    fill={
                      status
                        ? "oklch(0.96 0.01 0 / 0.92)"
                        : "oklch(0.55 0.01 0 / 0.7)"
                    }
                    style={{ pointerEvents: "none", userSelect: "none" }}
                  >
                    {abbr}
                  </text>
                );
              })}

              {/* Hover tooltip */}
              {hovered && STATE_CENTROIDS[hovered] && (
                <g
                  transform={`translate(${Math.min(STATE_CENTROIDS[hovered][0] + 8, 860)}, ${Math.max(STATE_CENTROIDS[hovered][1] - 24, 10)})`}
                  style={{ pointerEvents: "none" }}
                >
                  <rect
                    x="0"
                    y="0"
                    width={STATE_NAMES[hovered]?.length * 6.5 + 16}
                    height="20"
                    rx="4"
                    fill="oklch(0.14 0.012 265 / 0.95)"
                  />
                  <text
                    x="8"
                    y="13"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="sans-serif"
                    fill="oklch(0.92 0.008 0)"
                  >
                    {STATE_NAMES[hovered]}
                  </text>
                </g>
              )}

              {/* Legend */}
              <g transform="translate(20, 530)">
                <rect
                  x="0"
                  y="0"
                  width="170"
                  height="80"
                  rx="10"
                  fill="oklch(0.14 0.012 265 / 0.92)"
                />
                {[
                  { label: "Visited", color: "oklch(0.58 0.19 257)", y: 18 },
                  { label: "Lived", color: "oklch(0.68 0.22 55)", y: 38 },
                  { label: "Wishlist", color: "oklch(0.60 0.18 152)", y: 58 },
                ].map((item) => (
                  <g key={item.label}>
                    <rect
                      x="12"
                      y={item.y - 6}
                      width="11"
                      height="11"
                      rx="3"
                      fill={item.color}
                    />
                    <text
                      x="30"
                      y={item.y + 3}
                      fontSize="10"
                      fill="oklch(0.78 0.01 0)"
                      fontFamily="sans-serif"
                    >
                      {item.label}
                    </text>
                  </g>
                ))}
              </g>

              {/* AK / HI labels */}
              <text
                x="155"
                y="600"
                textAnchor="middle"
                fontSize="8"
                fontFamily="sans-serif"
                fill="oklch(0.45 0.01 0)"
              >
                Alaska
              </text>
              <text
                x="265"
                y="600"
                textAnchor="middle"
                fontSize="8"
                fontFamily="sans-serif"
                fill="oklch(0.45 0.01 0)"
              >
                Hawaii
              </text>
            </svg>
          )}
        </div>

        {/* ── Detail Panel ──────────────────────────────────────── */}
        {selected && (
          <StateDetailPanel
            state={selected}
            trips={stateTrips}
            tripsLoading={tripsLoading}
            counts={counts}
            isPendingStatus={updateStatus.isPending}
            isPendingNotes={updateNotes.isPending}
            localNotes={localNotes}
            notesSaved={notesSaved}
            onNotesChange={setLocalNotes}
            onSaveNotes={handleSaveNotes}
            onStatusUpdate={handleStatusUpdate}
            onClose={() => setSelected(null)}
          />
        )}
      </div>
    </div>
  );
}

// ─── State Detail Panel ───────────────────────────────────────────────────────

import type { Trip } from "@/backend";

interface PanelProps {
  state: USStatePublic;
  trips: Trip[];
  tripsLoading: boolean;
  counts: { visited: number; lived: number; wishlist: number };
  isPendingStatus: boolean;
  isPendingNotes: boolean;
  localNotes: string;
  notesSaved: boolean;
  onNotesChange: (v: string) => void;
  onSaveNotes: () => void;
  onStatusUpdate: (s: TravelStatus) => void;
  onClose: () => void;
}

function StateDetailPanel({
  state,
  trips,
  tripsLoading,
  counts,
  isPendingStatus,
  isPendingNotes,
  localNotes,
  notesSaved,
  onNotesChange,
  onSaveNotes,
  onStatusUpdate,
  onClose,
}: PanelProps) {
  return (
    <aside
      className="w-80 shrink-0 border-l border-border bg-card flex flex-col overflow-y-auto"
      data-ocid="states-detail-panel"
    >
      {/* Panel header */}
      <div className="flex items-start justify-between p-5 border-b border-border">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
            {state.abbreviation}
          </p>
          <h2 className="font-display text-lg font-semibold text-foreground leading-tight">
            {state.name}
          </h2>
          {state.status && (
            <Badge
              variant="outline"
              className={`mt-2 text-xs capitalize status-${state.status}`}
            >
              {STATUS_LABELS[state.status] ?? state.status}
            </Badge>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 text-muted-foreground hover:text-foreground -mt-1 -mr-1"
          onClick={onClose}
          aria-label="Close panel"
          data-ocid="states-panel-close"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Status buttons */}
      <div className="p-5 flex flex-col gap-3 border-b border-border">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Mark as
        </p>
        <div className="grid grid-cols-3 gap-2">
          {(TRAVEL_STATUSES as TravelStatus[]).map((s) => (
            <Button
              key={String(s)}
              variant={state.status === s ? "default" : "outline"}
              size="sm"
              disabled={isPendingStatus}
              className={`capitalize text-xs h-8 ${
                state.status === s
                  ? s === "visited"
                    ? "bg-primary/90 hover:bg-primary"
                    : s === "lived"
                      ? "bg-amber-500/90 hover:bg-amber-500 text-white border-0"
                      : "bg-emerald-600/90 hover:bg-emerald-600 text-white border-0"
                  : "border-border bg-background hover:bg-muted"
              }`}
              onClick={() => onStatusUpdate(s)}
              data-ocid={`states-status-btn-${s}`}
            >
              <MapPin className="h-3 w-3 mr-1" />
              {STATUS_LABELS[s ?? ""] ?? ""}
            </Button>
          ))}
        </div>
        {state.status && (
          <Button
            variant="ghost"
            size="sm"
            disabled={isPendingStatus}
            className="text-muted-foreground hover:text-destructive text-xs"
            onClick={() => onStatusUpdate(null)}
            data-ocid="states-status-clear"
          >
            Clear status
          </Button>
        )}
      </div>

      {/* Notes */}
      <div className="p-5 flex flex-col gap-3 border-b border-border">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Notes
        </p>
        <textarea
          value={localNotes}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder={`Notes about ${state.name}…`}
          rows={3}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring"
          data-ocid="states-notes-textarea"
        />
        <Button
          size="sm"
          variant="outline"
          className="self-end text-xs h-8 gap-1.5"
          disabled={isPendingNotes}
          onClick={onSaveNotes}
          data-ocid="states-notes-save"
        >
          <Save className="h-3.5 w-3.5" />
          {notesSaved ? "Saved!" : isPendingNotes ? "Saving…" : "Save notes"}
        </Button>
      </div>

      {/* Visits timeline */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Visits to {state.abbreviation}
        </p>
        {tripsLoading ? (
          <div className="flex flex-col gap-2">
            <Skeleton className="h-14 w-full rounded-lg" />
            <Skeleton className="h-14 w-full rounded-lg" />
          </div>
        ) : trips.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-6 text-center">
            <CalendarDays className="h-8 w-8 text-muted-foreground/40" />
            <p className="text-sm text-muted-foreground">
              No trips logged here yet
            </p>
          </div>
        ) : (
          <ol className="flex flex-col gap-2">
            {trips.map((trip) => (
              <li
                key={String(trip.id)}
                className="rounded-lg border border-border bg-background px-3 py-2.5 flex flex-col gap-1"
                data-ocid="state-trip-item"
              >
                <div className="flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  <span className="text-xs font-medium text-foreground tabular-nums">
                    {formatDateRange(trip.start_date, trip.end_date)}
                  </span>
                </div>
                {trip.city && (
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    <span className="text-xs text-muted-foreground">
                      {trip.city}
                    </span>
                  </div>
                )}
                {trip.notes && (
                  <p className="text-xs text-muted-foreground/80 line-clamp-2 mt-0.5 leading-relaxed">
                    {trip.notes}
                  </p>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>

      {/* Progress bar */}
      <div className="p-5 border-t border-border">
        <p className="text-xs text-muted-foreground">
          {counts.visited + counts.lived} of 50 states explored
        </p>
        <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full progress-fill rounded-full transition-all duration-500"
            style={{
              width: `${((counts.visited + counts.lived) / 50) * 100}%`,
            }}
          />
        </div>
      </div>
    </aside>
  );
}
