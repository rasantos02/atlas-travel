import Map    "mo:core/Map";
import Iter   "mo:core/Iter";

import Types  "../types/countries";

module {
  public type Country       = Types.Country;
  public type CountryPublic = Types.CountryPublic;

  /// Convert mutable Country to immutable public type
  public func toPublic(c : Country) : CountryPublic {
    {
      iso_alpha2   = c.iso_alpha2;
      iso_alpha3   = c.iso_alpha3;
      name         = c.name;
      continent    = c.continent;
      capital_city = c.capital_city;
      capital_lat  = c.capital_lat;
      capital_lng  = c.capital_lng;
      flag_emoji   = c.flag_emoji;
      status       = c.status;
      notes        = c.notes;
    }
  };

  /// Build and return the full seed list of ~195 world countries
  public func seedData() : [Types.AddCountryPayload] {
    [
      { iso_alpha2="AF"; iso_alpha3="AFG"; name="Afghanistan";            continent="Asia";          capital_city="Kabul";          capital_lat=34.52;  capital_lng=69.18;   flag_emoji="🇦🇫" },
      { iso_alpha2="AL"; iso_alpha3="ALB"; name="Albania";               continent="Europe";        capital_city="Tirana";         capital_lat=41.33;  capital_lng=19.82;   flag_emoji="🇦🇱" },
      { iso_alpha2="DZ"; iso_alpha3="DZA"; name="Algeria";               continent="Africa";        capital_city="Algiers";        capital_lat=36.74;  capital_lng=3.06;    flag_emoji="🇩🇿" },
      { iso_alpha2="AD"; iso_alpha3="AND"; name="Andorra";               continent="Europe";        capital_city="Andorra la Vella"; capital_lat=42.51; capital_lng=1.52;   flag_emoji="🇦🇩" },
      { iso_alpha2="AO"; iso_alpha3="AGO"; name="Angola";                continent="Africa";        capital_city="Luanda";         capital_lat=-8.84;  capital_lng=13.23;   flag_emoji="🇦🇴" },
      { iso_alpha2="AG"; iso_alpha3="ATG"; name="Antigua and Barbuda";   continent="North America"; capital_city="Saint John's";   capital_lat=17.12;  capital_lng=-61.85;  flag_emoji="🇦🇬" },
      { iso_alpha2="AR"; iso_alpha3="ARG"; name="Argentina";             continent="South America"; capital_city="Buenos Aires";   capital_lat=-34.61; capital_lng=-58.37;  flag_emoji="🇦🇷" },
      { iso_alpha2="AM"; iso_alpha3="ARM"; name="Armenia";               continent="Asia";          capital_city="Yerevan";        capital_lat=40.18;  capital_lng=44.51;   flag_emoji="🇦🇲" },
      { iso_alpha2="AU"; iso_alpha3="AUS"; name="Australia";             continent="Oceania";       capital_city="Canberra";       capital_lat=-35.28; capital_lng=149.13;  flag_emoji="🇦🇺" },
      { iso_alpha2="AT"; iso_alpha3="AUT"; name="Austria";               continent="Europe";        capital_city="Vienna";         capital_lat=48.21;  capital_lng=16.37;   flag_emoji="🇦🇹" },
      { iso_alpha2="AZ"; iso_alpha3="AZE"; name="Azerbaijan";            continent="Asia";          capital_city="Baku";           capital_lat=40.41;  capital_lng=49.87;   flag_emoji="🇦🇿" },
      { iso_alpha2="BS"; iso_alpha3="BHS"; name="Bahamas";               continent="North America"; capital_city="Nassau";         capital_lat=25.06;  capital_lng=-77.35;  flag_emoji="🇧🇸" },
      { iso_alpha2="BH"; iso_alpha3="BHR"; name="Bahrain";               continent="Asia";          capital_city="Manama";         capital_lat=26.21;  capital_lng=50.59;   flag_emoji="🇧🇭" },
      { iso_alpha2="BD"; iso_alpha3="BGD"; name="Bangladesh";            continent="Asia";          capital_city="Dhaka";          capital_lat=23.72;  capital_lng=90.41;   flag_emoji="🇧🇩" },
      { iso_alpha2="BB"; iso_alpha3="BRB"; name="Barbados";              continent="North America"; capital_city="Bridgetown";     capital_lat=13.10;  capital_lng=-59.62;  flag_emoji="🇧🇧" },
      { iso_alpha2="BY"; iso_alpha3="BLR"; name="Belarus";               continent="Europe";        capital_city="Minsk";          capital_lat=53.90;  capital_lng=27.57;   flag_emoji="🇧🇾" },
      { iso_alpha2="BE"; iso_alpha3="BEL"; name="Belgium";               continent="Europe";        capital_city="Brussels";       capital_lat=50.85;  capital_lng=4.35;    flag_emoji="🇧🇪" },
      { iso_alpha2="BZ"; iso_alpha3="BLZ"; name="Belize";                continent="North America"; capital_city="Belmopan";       capital_lat=17.25;  capital_lng=-88.77;  flag_emoji="🇧🇿" },
      { iso_alpha2="BJ"; iso_alpha3="BEN"; name="Benin";                 continent="Africa";        capital_city="Porto-Novo";     capital_lat=6.37;   capital_lng=2.42;    flag_emoji="🇧🇯" },
      { iso_alpha2="BT"; iso_alpha3="BTN"; name="Bhutan";                continent="Asia";          capital_city="Thimphu";        capital_lat=27.47;  capital_lng=89.64;   flag_emoji="🇧🇹" },
      { iso_alpha2="BO"; iso_alpha3="BOL"; name="Bolivia";               continent="South America"; capital_city="Sucre";          capital_lat=-16.50; capital_lng=-68.15;  flag_emoji="🇧🇴" },
      { iso_alpha2="BA"; iso_alpha3="BIH"; name="Bosnia and Herzegovina"; continent="Europe";       capital_city="Sarajevo";       capital_lat=43.85;  capital_lng=18.36;   flag_emoji="🇧🇦" },
      { iso_alpha2="BW"; iso_alpha3="BWA"; name="Botswana";              continent="Africa";        capital_city="Gaborone";       capital_lat=-24.65; capital_lng=25.91;   flag_emoji="🇧🇼" },
      { iso_alpha2="BR"; iso_alpha3="BRA"; name="Brazil";                continent="South America"; capital_city="Brasília";       capital_lat=-15.78; capital_lng=-47.93;  flag_emoji="🇧🇷" },
      { iso_alpha2="BN"; iso_alpha3="BRN"; name="Brunei";                continent="Asia";          capital_city="Bandar Seri Begawan"; capital_lat=4.94; capital_lng=114.95; flag_emoji="🇧🇳" },
      { iso_alpha2="BG"; iso_alpha3="BGR"; name="Bulgaria";              continent="Europe";        capital_city="Sofia";          capital_lat=42.70;  capital_lng=23.32;   flag_emoji="🇧🇬" },
      { iso_alpha2="BF"; iso_alpha3="BFA"; name="Burkina Faso";          continent="Africa";        capital_city="Ouagadougou";    capital_lat=12.37;  capital_lng=-1.53;   flag_emoji="🇧🇫" },
      { iso_alpha2="BI"; iso_alpha3="BDI"; name="Burundi";               continent="Africa";        capital_city="Gitega";         capital_lat=-3.43;  capital_lng=29.93;   flag_emoji="🇧🇮" },
      { iso_alpha2="CV"; iso_alpha3="CPV"; name="Cabo Verde";            continent="Africa";        capital_city="Praia";          capital_lat=14.93;  capital_lng=-23.51;  flag_emoji="🇨🇻" },
      { iso_alpha2="KH"; iso_alpha3="KHM"; name="Cambodia";              continent="Asia";          capital_city="Phnom Penh";     capital_lat=11.57;  capital_lng=104.92;  flag_emoji="🇰🇭" },
      { iso_alpha2="CM"; iso_alpha3="CMR"; name="Cameroon";              continent="Africa";        capital_city="Yaoundé";        capital_lat=3.87;   capital_lng=11.52;   flag_emoji="🇨🇲" },
      { iso_alpha2="CA"; iso_alpha3="CAN"; name="Canada";                continent="North America"; capital_city="Ottawa";         capital_lat=45.42;  capital_lng=-75.69;  flag_emoji="🇨🇦" },
      { iso_alpha2="CF"; iso_alpha3="CAF"; name="Central African Republic"; continent="Africa";     capital_city="Bangui";         capital_lat=4.36;   capital_lng=18.56;   flag_emoji="🇨🇫" },
      { iso_alpha2="TD"; iso_alpha3="TCD"; name="Chad";                  continent="Africa";        capital_city="N'Djamena";      capital_lat=12.11;  capital_lng=15.04;   flag_emoji="🇹🇩" },
      { iso_alpha2="CL"; iso_alpha3="CHL"; name="Chile";                 continent="South America"; capital_city="Santiago";       capital_lat=-33.46; capital_lng=-70.65;  flag_emoji="🇨🇱" },
      { iso_alpha2="CN"; iso_alpha3="CHN"; name="China";                 continent="Asia";          capital_city="Beijing";        capital_lat=39.93;  capital_lng=116.39;  flag_emoji="🇨🇳" },
      { iso_alpha2="CO"; iso_alpha3="COL"; name="Colombia";              continent="South America"; capital_city="Bogotá";         capital_lat=4.71;   capital_lng=-74.07;  flag_emoji="🇨🇴" },
      { iso_alpha2="KM"; iso_alpha3="COM"; name="Comoros";               continent="Africa";        capital_city="Moroni";         capital_lat=-11.70; capital_lng=43.26;   flag_emoji="🇰🇲" },
      { iso_alpha2="CG"; iso_alpha3="COG"; name="Congo";                 continent="Africa";        capital_city="Brazzaville";    capital_lat=-4.27;  capital_lng=15.28;   flag_emoji="🇨🇬" },
      { iso_alpha2="CD"; iso_alpha3="COD"; name="DR Congo";              continent="Africa";        capital_city="Kinshasa";       capital_lat=-4.32;  capital_lng=15.32;   flag_emoji="🇨🇩" },
      { iso_alpha2="CR"; iso_alpha3="CRI"; name="Costa Rica";            continent="North America"; capital_city="San José";       capital_lat=9.93;   capital_lng=-84.08;  flag_emoji="🇨🇷" },
      { iso_alpha2="CI"; iso_alpha3="CIV"; name="Côte d'Ivoire";         continent="Africa";        capital_city="Yamoussoukro";   capital_lat=6.82;   capital_lng=-5.28;   flag_emoji="🇨🇮" },
      { iso_alpha2="HR"; iso_alpha3="HRV"; name="Croatia";               continent="Europe";        capital_city="Zagreb";         capital_lat=45.81;  capital_lng=15.98;   flag_emoji="🇭🇷" },
      { iso_alpha2="CU"; iso_alpha3="CUB"; name="Cuba";                  continent="North America"; capital_city="Havana";         capital_lat=23.13;  capital_lng=-82.38;  flag_emoji="🇨🇺" },
      { iso_alpha2="CY"; iso_alpha3="CYP"; name="Cyprus";                continent="Europe";        capital_city="Nicosia";        capital_lat=35.17;  capital_lng=33.37;   flag_emoji="🇨🇾" },
      { iso_alpha2="CZ"; iso_alpha3="CZE"; name="Czech Republic";        continent="Europe";        capital_city="Prague";         capital_lat=50.09;  capital_lng=14.42;   flag_emoji="🇨🇿" },
      { iso_alpha2="DK"; iso_alpha3="DNK"; name="Denmark";               continent="Europe";        capital_city="Copenhagen";     capital_lat=55.68;  capital_lng=12.57;   flag_emoji="🇩🇰" },
      { iso_alpha2="DJ"; iso_alpha3="DJI"; name="Djibouti";              continent="Africa";        capital_city="Djibouti";       capital_lat=11.59;  capital_lng=43.15;   flag_emoji="🇩🇯" },
      { iso_alpha2="DM"; iso_alpha3="DMA"; name="Dominica";              continent="North America"; capital_city="Roseau";         capital_lat=15.30;  capital_lng=-61.39;  flag_emoji="🇩🇲" },
      { iso_alpha2="DO"; iso_alpha3="DOM"; name="Dominican Republic";    continent="North America"; capital_city="Santo Domingo";  capital_lat=18.48;  capital_lng=-69.90;  flag_emoji="🇩🇴" },
      { iso_alpha2="EC"; iso_alpha3="ECU"; name="Ecuador";               continent="South America"; capital_city="Quito";          capital_lat=-0.23;  capital_lng=-78.52;  flag_emoji="🇪🇨" },
      { iso_alpha2="EG"; iso_alpha3="EGY"; name="Egypt";                 continent="Africa";        capital_city="Cairo";          capital_lat=30.06;  capital_lng=31.25;   flag_emoji="🇪🇬" },
      { iso_alpha2="SV"; iso_alpha3="SLV"; name="El Salvador";           continent="North America"; capital_city="San Salvador";   capital_lat=13.69;  capital_lng=-89.19;  flag_emoji="🇸🇻" },
      { iso_alpha2="GQ"; iso_alpha3="GNQ"; name="Equatorial Guinea";     continent="Africa";        capital_city="Malabo";         capital_lat=3.75;   capital_lng=8.78;    flag_emoji="🇬🇶" },
      { iso_alpha2="ER"; iso_alpha3="ERI"; name="Eritrea";               continent="Africa";        capital_city="Asmara";         capital_lat=15.33;  capital_lng=38.93;   flag_emoji="🇪🇷" },
      { iso_alpha2="EE"; iso_alpha3="EST"; name="Estonia";               continent="Europe";        capital_city="Tallinn";        capital_lat=59.44;  capital_lng=24.75;   flag_emoji="🇪🇪" },
      { iso_alpha2="SZ"; iso_alpha3="SWZ"; name="Eswatini";              continent="Africa";        capital_city="Mbabane";        capital_lat=-26.32; capital_lng=31.13;   flag_emoji="🇸🇿" },
      { iso_alpha2="ET"; iso_alpha3="ETH"; name="Ethiopia";              continent="Africa";        capital_city="Addis Ababa";    capital_lat=9.03;   capital_lng=38.74;   flag_emoji="🇪🇹" },
      { iso_alpha2="FJ"; iso_alpha3="FJI"; name="Fiji";                  continent="Oceania";       capital_city="Suva";           capital_lat=-18.14; capital_lng=178.44;  flag_emoji="🇫🇯" },
      { iso_alpha2="FI"; iso_alpha3="FIN"; name="Finland";               continent="Europe";        capital_city="Helsinki";       capital_lat=60.17;  capital_lng=24.94;   flag_emoji="🇫🇮" },
      { iso_alpha2="FR"; iso_alpha3="FRA"; name="France";                continent="Europe";        capital_city="Paris";          capital_lat=48.85;  capital_lng=2.35;    flag_emoji="🇫🇷" },
      { iso_alpha2="GA"; iso_alpha3="GAB"; name="Gabon";                 continent="Africa";        capital_city="Libreville";     capital_lat=0.39;   capital_lng=9.45;    flag_emoji="🇬🇦" },
      { iso_alpha2="GM"; iso_alpha3="GMB"; name="Gambia";                continent="Africa";        capital_city="Banjul";         capital_lat=13.45;  capital_lng=-16.58;  flag_emoji="🇬🇲" },
      { iso_alpha2="GE"; iso_alpha3="GEO"; name="Georgia";               continent="Asia";          capital_city="Tbilisi";        capital_lat=41.69;  capital_lng=44.83;   flag_emoji="🇬🇪" },
      { iso_alpha2="DE"; iso_alpha3="DEU"; name="Germany";               continent="Europe";        capital_city="Berlin";         capital_lat=52.52;  capital_lng=13.41;   flag_emoji="🇩🇪" },
      { iso_alpha2="GH"; iso_alpha3="GHA"; name="Ghana";                 continent="Africa";        capital_city="Accra";          capital_lat=5.56;   capital_lng=-0.20;   flag_emoji="🇬🇭" },
      { iso_alpha2="GR"; iso_alpha3="GRC"; name="Greece";                continent="Europe";        capital_city="Athens";         capital_lat=37.98;  capital_lng=23.73;   flag_emoji="🇬🇷" },
      { iso_alpha2="GD"; iso_alpha3="GRD"; name="Grenada";               continent="North America"; capital_city="Saint George's"; capital_lat=12.05;  capital_lng=-61.75;  flag_emoji="🇬🇩" },
      { iso_alpha2="GT"; iso_alpha3="GTM"; name="Guatemala";             continent="North America"; capital_city="Guatemala City"; capital_lat=14.64;  capital_lng=-90.51;  flag_emoji="🇬🇹" },
      { iso_alpha2="GN"; iso_alpha3="GIN"; name="Guinea";                continent="Africa";        capital_city="Conakry";        capital_lat=9.54;   capital_lng=-13.68;  flag_emoji="🇬🇳" },
      { iso_alpha2="GW"; iso_alpha3="GNB"; name="Guinea-Bissau";         continent="Africa";        capital_city="Bissau";         capital_lat=11.86;  capital_lng=-15.60;  flag_emoji="🇬🇼" },
      { iso_alpha2="GY"; iso_alpha3="GUY"; name="Guyana";                continent="South America"; capital_city="Georgetown";     capital_lat=6.80;   capital_lng=-58.15;  flag_emoji="🇬🇾" },
      { iso_alpha2="HT"; iso_alpha3="HTI"; name="Haiti";                 continent="North America"; capital_city="Port-au-Prince"; capital_lat=18.54;  capital_lng=-72.34;  flag_emoji="🇭🇹" },
      { iso_alpha2="HN"; iso_alpha3="HND"; name="Honduras";              continent="North America"; capital_city="Tegucigalpa";    capital_lat=14.09;  capital_lng=-87.21;  flag_emoji="🇭🇳" },
      { iso_alpha2="HU"; iso_alpha3="HUN"; name="Hungary";               continent="Europe";        capital_city="Budapest";       capital_lat=47.50;  capital_lng=19.04;   flag_emoji="🇭🇺" },
      { iso_alpha2="IS"; iso_alpha3="ISL"; name="Iceland";               continent="Europe";        capital_city="Reykjavik";      capital_lat=64.14;  capital_lng=-21.94;  flag_emoji="🇮🇸" },
      { iso_alpha2="IN"; iso_alpha3="IND"; name="India";                 continent="Asia";          capital_city="New Delhi";      capital_lat=28.64;  capital_lng=77.22;   flag_emoji="🇮🇳" },
      { iso_alpha2="ID"; iso_alpha3="IDN"; name="Indonesia";             continent="Asia";          capital_city="Jakarta";        capital_lat=-6.21;  capital_lng=106.85;  flag_emoji="🇮🇩" },
      { iso_alpha2="IR"; iso_alpha3="IRN"; name="Iran";                  continent="Asia";          capital_city="Tehran";         capital_lat=35.69;  capital_lng=51.42;   flag_emoji="🇮🇷" },
      { iso_alpha2="IQ"; iso_alpha3="IRQ"; name="Iraq";                  continent="Asia";          capital_city="Baghdad";        capital_lat=33.34;  capital_lng=44.40;   flag_emoji="🇮🇶" },
      { iso_alpha2="IE"; iso_alpha3="IRL"; name="Ireland";               continent="Europe";        capital_city="Dublin";         capital_lat=53.33;  capital_lng=-6.25;   flag_emoji="🇮🇪" },
      { iso_alpha2="IL"; iso_alpha3="ISR"; name="Israel";                continent="Asia";          capital_city="Jerusalem";      capital_lat=31.77;  capital_lng=35.22;   flag_emoji="🇮🇱" },
      { iso_alpha2="IT"; iso_alpha3="ITA"; name="Italy";                 continent="Europe";        capital_city="Rome";           capital_lat=41.90;  capital_lng=12.48;   flag_emoji="🇮🇹" },
      { iso_alpha2="JM"; iso_alpha3="JAM"; name="Jamaica";               continent="North America"; capital_city="Kingston";       capital_lat=18.00;  capital_lng=-76.79;  flag_emoji="🇯🇲" },
      { iso_alpha2="JP"; iso_alpha3="JPN"; name="Japan";                 continent="Asia";          capital_city="Tokyo";          capital_lat=35.69;  capital_lng=139.69;  flag_emoji="🇯🇵" },
      { iso_alpha2="JO"; iso_alpha3="JOR"; name="Jordan";                continent="Asia";          capital_city="Amman";          capital_lat=31.95;  capital_lng=35.93;   flag_emoji="🇯🇴" },
      { iso_alpha2="KZ"; iso_alpha3="KAZ"; name="Kazakhstan";            continent="Asia";          capital_city="Nur-Sultan";     capital_lat=51.18;  capital_lng=71.45;   flag_emoji="🇰🇿" },
      { iso_alpha2="KE"; iso_alpha3="KEN"; name="Kenya";                 continent="Africa";        capital_city="Nairobi";        capital_lat=-1.28;  capital_lng=36.82;   flag_emoji="🇰🇪" },
      { iso_alpha2="KI"; iso_alpha3="KIR"; name="Kiribati";              continent="Oceania";       capital_city="South Tarawa";   capital_lat=1.33;   capital_lng=173.02;  flag_emoji="🇰🇮" },
      { iso_alpha2="KW"; iso_alpha3="KWT"; name="Kuwait";                continent="Asia";          capital_city="Kuwait City";    capital_lat=29.37;  capital_lng=47.98;   flag_emoji="🇰🇼" },
      { iso_alpha2="KG"; iso_alpha3="KGZ"; name="Kyrgyzstan";            continent="Asia";          capital_city="Bishkek";        capital_lat=42.87;  capital_lng=74.59;   flag_emoji="🇰🇬" },
      { iso_alpha2="LA"; iso_alpha3="LAO"; name="Laos";                  continent="Asia";          capital_city="Vientiane";      capital_lat=17.97;  capital_lng=102.61;  flag_emoji="🇱🇦" },
      { iso_alpha2="LV"; iso_alpha3="LVA"; name="Latvia";                continent="Europe";        capital_city="Riga";           capital_lat=56.95;  capital_lng=24.11;   flag_emoji="🇱🇻" },
      { iso_alpha2="LB"; iso_alpha3="LBN"; name="Lebanon";               continent="Asia";          capital_city="Beirut";         capital_lat=33.89;  capital_lng=35.50;   flag_emoji="🇱🇧" },
      { iso_alpha2="LS"; iso_alpha3="LSO"; name="Lesotho";               continent="Africa";        capital_city="Maseru";         capital_lat=-29.32; capital_lng=27.48;   flag_emoji="🇱🇸" },
      { iso_alpha2="LR"; iso_alpha3="LBR"; name="Liberia";               continent="Africa";        capital_city="Monrovia";       capital_lat=6.30;   capital_lng=-10.80;  flag_emoji="🇱🇷" },
      { iso_alpha2="LY"; iso_alpha3="LBY"; name="Libya";                 continent="Africa";        capital_city="Tripoli";        capital_lat=32.90;  capital_lng=13.18;   flag_emoji="🇱🇾" },
      { iso_alpha2="LI"; iso_alpha3="LIE"; name="Liechtenstein";         continent="Europe";        capital_city="Vaduz";          capital_lat=47.14;  capital_lng=9.52;    flag_emoji="🇱🇮" },
      { iso_alpha2="LT"; iso_alpha3="LTU"; name="Lithuania";             continent="Europe";        capital_city="Vilnius";        capital_lat=54.69;  capital_lng=25.28;   flag_emoji="🇱🇹" },
      { iso_alpha2="LU"; iso_alpha3="LUX"; name="Luxembourg";            continent="Europe";        capital_city="Luxembourg";     capital_lat=49.61;  capital_lng=6.13;    flag_emoji="🇱🇺" },
      { iso_alpha2="MG"; iso_alpha3="MDG"; name="Madagascar";            continent="Africa";        capital_city="Antananarivo";   capital_lat=-18.92; capital_lng=47.54;   flag_emoji="🇲🇬" },
      { iso_alpha2="MW"; iso_alpha3="MWI"; name="Malawi";                continent="Africa";        capital_city="Lilongwe";       capital_lat=-13.97; capital_lng=33.79;   flag_emoji="🇲🇼" },
      { iso_alpha2="MY"; iso_alpha3="MYS"; name="Malaysia";              continent="Asia";          capital_city="Kuala Lumpur";   capital_lat=3.15;   capital_lng=101.69;  flag_emoji="🇲🇾" },
      { iso_alpha2="MV"; iso_alpha3="MDV"; name="Maldives";              continent="Asia";          capital_city="Malé";           capital_lat=4.18;   capital_lng=73.51;   flag_emoji="🇲🇻" },
      { iso_alpha2="ML"; iso_alpha3="MLI"; name="Mali";                  continent="Africa";        capital_city="Bamako";         capital_lat=12.65;  capital_lng=-8.00;   flag_emoji="🇲🇱" },
      { iso_alpha2="MT"; iso_alpha3="MLT"; name="Malta";                 continent="Europe";        capital_city="Valletta";       capital_lat=35.90;  capital_lng=14.51;   flag_emoji="🇲🇹" },
      { iso_alpha2="MH"; iso_alpha3="MHL"; name="Marshall Islands";      continent="Oceania";       capital_city="Majuro";         capital_lat=7.10;   capital_lng=171.38;  flag_emoji="🇲🇭" },
      { iso_alpha2="MR"; iso_alpha3="MRT"; name="Mauritania";            continent="Africa";        capital_city="Nouakchott";     capital_lat=18.08;  capital_lng=-15.97;  flag_emoji="🇲🇷" },
      { iso_alpha2="MU"; iso_alpha3="MUS"; name="Mauritius";             continent="Africa";        capital_city="Port Louis";     capital_lat=-20.16; capital_lng=57.50;   flag_emoji="🇲🇺" },
      { iso_alpha2="MX"; iso_alpha3="MEX"; name="Mexico";                continent="North America"; capital_city="Mexico City";    capital_lat=19.43;  capital_lng=-99.13;  flag_emoji="🇲🇽" },
      { iso_alpha2="FM"; iso_alpha3="FSM"; name="Micronesia";            continent="Oceania";       capital_city="Palikir";        capital_lat=6.92;   capital_lng=158.16;  flag_emoji="🇫🇲" },
      { iso_alpha2="MD"; iso_alpha3="MDA"; name="Moldova";               continent="Europe";        capital_city="Chișinău";       capital_lat=47.01;  capital_lng=28.86;   flag_emoji="🇲🇩" },
      { iso_alpha2="MC"; iso_alpha3="MCO"; name="Monaco";                continent="Europe";        capital_city="Monaco";         capital_lat=43.73;  capital_lng=7.42;    flag_emoji="🇲🇨" },
      { iso_alpha2="MN"; iso_alpha3="MNG"; name="Mongolia";              continent="Asia";          capital_city="Ulaanbaatar";    capital_lat=47.91;  capital_lng=106.92;  flag_emoji="🇲🇳" },
      { iso_alpha2="ME"; iso_alpha3="MNE"; name="Montenegro";            continent="Europe";        capital_city="Podgorica";      capital_lat=42.44;  capital_lng=19.26;   flag_emoji="🇲🇪" },
      { iso_alpha2="MA"; iso_alpha3="MAR"; name="Morocco";               continent="Africa";        capital_city="Rabat";          capital_lat=34.01;  capital_lng=-6.83;   flag_emoji="🇲🇦" },
      { iso_alpha2="MZ"; iso_alpha3="MOZ"; name="Mozambique";            continent="Africa";        capital_city="Maputo";         capital_lat=-25.97; capital_lng=32.59;   flag_emoji="🇲🇿" },
      { iso_alpha2="MM"; iso_alpha3="MMR"; name="Myanmar";               continent="Asia";          capital_city="Naypyidaw";      capital_lat=19.76;  capital_lng=96.08;   flag_emoji="🇲🇲" },
      { iso_alpha2="NA"; iso_alpha3="NAM"; name="Namibia";               continent="Africa";        capital_city="Windhoek";       capital_lat=-22.56; capital_lng=17.08;   flag_emoji="🇳🇦" },
      { iso_alpha2="NR"; iso_alpha3="NRU"; name="Nauru";                 continent="Oceania";       capital_city="Yaren";          capital_lat=-0.55;  capital_lng=166.92;  flag_emoji="🇳🇷" },
      { iso_alpha2="NP"; iso_alpha3="NPL"; name="Nepal";                 continent="Asia";          capital_city="Kathmandu";      capital_lat=27.72;  capital_lng=85.32;   flag_emoji="🇳🇵" },
      { iso_alpha2="NL"; iso_alpha3="NLD"; name="Netherlands";           continent="Europe";        capital_city="Amsterdam";      capital_lat=52.37;  capital_lng=4.90;    flag_emoji="🇳🇱" },
      { iso_alpha2="NZ"; iso_alpha3="NZL"; name="New Zealand";           continent="Oceania";       capital_city="Wellington";     capital_lat=-41.29; capital_lng=174.78;  flag_emoji="🇳🇿" },
      { iso_alpha2="NI"; iso_alpha3="NIC"; name="Nicaragua";             continent="North America"; capital_city="Managua";        capital_lat=12.13;  capital_lng=-86.28;  flag_emoji="🇳🇮" },
      { iso_alpha2="NE"; iso_alpha3="NER"; name="Niger";                 continent="Africa";        capital_city="Niamey";         capital_lat=13.51;  capital_lng=2.12;    flag_emoji="🇳🇪" },
      { iso_alpha2="NG"; iso_alpha3="NGA"; name="Nigeria";               continent="Africa";        capital_city="Abuja";          capital_lat=9.07;   capital_lng=7.48;    flag_emoji="🇳🇬" },
      { iso_alpha2="KP"; iso_alpha3="PRK"; name="North Korea";           continent="Asia";          capital_city="Pyongyang";      capital_lat=39.02;  capital_lng=125.74;  flag_emoji="🇰🇵" },
      { iso_alpha2="MK"; iso_alpha3="MKD"; name="North Macedonia";       continent="Europe";        capital_city="Skopje";         capital_lat=42.00;  capital_lng=21.43;   flag_emoji="🇲🇰" },
      { iso_alpha2="NO"; iso_alpha3="NOR"; name="Norway";                continent="Europe";        capital_city="Oslo";           capital_lat=59.91;  capital_lng=10.75;   flag_emoji="🇳🇴" },
      { iso_alpha2="OM"; iso_alpha3="OMN"; name="Oman";                  continent="Asia";          capital_city="Muscat";         capital_lat=23.61;  capital_lng=58.59;   flag_emoji="🇴🇲" },
      { iso_alpha2="PK"; iso_alpha3="PAK"; name="Pakistan";              continent="Asia";          capital_city="Islamabad";      capital_lat=33.72;  capital_lng=73.05;   flag_emoji="🇵🇰" },
      { iso_alpha2="PW"; iso_alpha3="PLW"; name="Palau";                 continent="Oceania";       capital_city="Ngerulmud";      capital_lat=7.50;   capital_lng=134.62;  flag_emoji="🇵🇼" },
      { iso_alpha2="PA"; iso_alpha3="PAN"; name="Panama";                continent="North America"; capital_city="Panama City";    capital_lat=8.99;   capital_lng=-79.52;  flag_emoji="🇵🇦" },
      { iso_alpha2="PG"; iso_alpha3="PNG"; name="Papua New Guinea";      continent="Oceania";       capital_city="Port Moresby";   capital_lat=-9.46;  capital_lng=147.19;  flag_emoji="🇵🇬" },
      { iso_alpha2="PY"; iso_alpha3="PRY"; name="Paraguay";              continent="South America"; capital_city="Asunción";       capital_lat=-25.29; capital_lng=-57.65;  flag_emoji="🇵🇾" },
      { iso_alpha2="PE"; iso_alpha3="PER"; name="Peru";                  continent="South America"; capital_city="Lima";           capital_lat=-12.05; capital_lng=-77.04;  flag_emoji="🇵🇪" },
      { iso_alpha2="PH"; iso_alpha3="PHL"; name="Philippines";           continent="Asia";          capital_city="Manila";         capital_lat=14.60;  capital_lng=120.98;  flag_emoji="🇵🇭" },
      { iso_alpha2="PL"; iso_alpha3="POL"; name="Poland";                continent="Europe";        capital_city="Warsaw";         capital_lat=52.23;  capital_lng=21.01;   flag_emoji="🇵🇱" },
      { iso_alpha2="PT"; iso_alpha3="PRT"; name="Portugal";              continent="Europe";        capital_city="Lisbon";         capital_lat=38.72;  capital_lng=-9.14;   flag_emoji="🇵🇹" },
      { iso_alpha2="QA"; iso_alpha3="QAT"; name="Qatar";                 continent="Asia";          capital_city="Doha";           capital_lat=25.29;  capital_lng=51.53;   flag_emoji="🇶🇦" },
      { iso_alpha2="RO"; iso_alpha3="ROU"; name="Romania";               continent="Europe";        capital_city="Bucharest";      capital_lat=44.44;  capital_lng=26.10;   flag_emoji="🇷🇴" },
      { iso_alpha2="RU"; iso_alpha3="RUS"; name="Russia";                continent="Europe";        capital_city="Moscow";         capital_lat=55.75;  capital_lng=37.62;   flag_emoji="🇷🇺" },
      { iso_alpha2="RW"; iso_alpha3="RWA"; name="Rwanda";                continent="Africa";        capital_city="Kigali";         capital_lat=-1.95;  capital_lng=30.06;   flag_emoji="🇷🇼" },
      { iso_alpha2="KN"; iso_alpha3="KNA"; name="Saint Kitts and Nevis"; continent="North America"; capital_city="Basseterre";     capital_lat=17.30;  capital_lng=-62.72;  flag_emoji="🇰🇳" },
      { iso_alpha2="LC"; iso_alpha3="LCA"; name="Saint Lucia";           continent="North America"; capital_city="Castries";       capital_lat=14.01;  capital_lng=-61.01;  flag_emoji="🇱🇨" },
      { iso_alpha2="VC"; iso_alpha3="VCT"; name="Saint Vincent and the Grenadines"; continent="North America"; capital_city="Kingstown"; capital_lat=13.16; capital_lng=-61.22; flag_emoji="🇻🇨" },
      { iso_alpha2="WS"; iso_alpha3="WSM"; name="Samoa";                 continent="Oceania";       capital_city="Apia";           capital_lat=-13.82; capital_lng=-171.77; flag_emoji="🇼🇸" },
      { iso_alpha2="SM"; iso_alpha3="SMR"; name="San Marino";            continent="Europe";        capital_city="San Marino";     capital_lat=43.94;  capital_lng=12.46;   flag_emoji="🇸🇲" },
      { iso_alpha2="ST"; iso_alpha3="STP"; name="São Tomé and Príncipe"; continent="Africa";        capital_city="São Tomé";       capital_lat=0.34;   capital_lng=6.73;    flag_emoji="🇸🇹" },
      { iso_alpha2="SA"; iso_alpha3="SAU"; name="Saudi Arabia";          continent="Asia";          capital_city="Riyadh";         capital_lat=24.69;  capital_lng=46.72;   flag_emoji="🇸🇦" },
      { iso_alpha2="SN"; iso_alpha3="SEN"; name="Senegal";               continent="Africa";        capital_city="Dakar";          capital_lat=14.73;  capital_lng=-17.47;  flag_emoji="🇸🇳" },
      { iso_alpha2="RS"; iso_alpha3="SRB"; name="Serbia";                continent="Europe";        capital_city="Belgrade";       capital_lat=44.80;  capital_lng=20.47;   flag_emoji="🇷🇸" },
      { iso_alpha2="SC"; iso_alpha3="SYC"; name="Seychelles";            continent="Africa";        capital_city="Victoria";       capital_lat=-4.62;  capital_lng=55.45;   flag_emoji="🇸🇨" },
      { iso_alpha2="SL"; iso_alpha3="SLE"; name="Sierra Leone";          continent="Africa";        capital_city="Freetown";       capital_lat=8.49;   capital_lng=-13.23;  flag_emoji="🇸🇱" },
      { iso_alpha2="SG"; iso_alpha3="SGP"; name="Singapore";             continent="Asia";          capital_city="Singapore";      capital_lat=1.29;   capital_lng=103.85;  flag_emoji="🇸🇬" },
      { iso_alpha2="SK"; iso_alpha3="SVK"; name="Slovakia";              continent="Europe";        capital_city="Bratislava";     capital_lat=48.15;  capital_lng=17.11;   flag_emoji="🇸🇰" },
      { iso_alpha2="SI"; iso_alpha3="SVN"; name="Slovenia";              continent="Europe";        capital_city="Ljubljana";      capital_lat=46.05;  capital_lng=14.51;   flag_emoji="🇸🇮" },
      { iso_alpha2="SB"; iso_alpha3="SLB"; name="Solomon Islands";       continent="Oceania";       capital_city="Honiara";        capital_lat=-9.43;  capital_lng=160.06;  flag_emoji="🇸🇧" },
      { iso_alpha2="SO"; iso_alpha3="SOM"; name="Somalia";               continent="Africa";        capital_city="Mogadishu";      capital_lat=2.05;   capital_lng=45.34;   flag_emoji="🇸🇴" },
      { iso_alpha2="ZA"; iso_alpha3="ZAF"; name="South Africa";          continent="Africa";        capital_city="Pretoria";       capital_lat=-25.74; capital_lng=28.19;   flag_emoji="🇿🇦" },
      { iso_alpha2="SS"; iso_alpha3="SSD"; name="South Sudan";           continent="Africa";        capital_city="Juba";           capital_lat=4.86;   capital_lng=31.60;   flag_emoji="🇸🇸" },
      { iso_alpha2="ES"; iso_alpha3="ESP"; name="Spain";                 continent="Europe";        capital_city="Madrid";         capital_lat=40.42;  capital_lng=-3.70;   flag_emoji="🇪🇸" },
      { iso_alpha2="LK"; iso_alpha3="LKA"; name="Sri Lanka";             continent="Asia";          capital_city="Colombo";        capital_lat=6.92;   capital_lng=79.86;   flag_emoji="🇱🇰" },
      { iso_alpha2="SD"; iso_alpha3="SDN"; name="Sudan";                 continent="Africa";        capital_city="Khartoum";       capital_lat=15.55;  capital_lng=32.53;   flag_emoji="🇸🇩" },
      { iso_alpha2="SR"; iso_alpha3="SUR"; name="Suriname";              continent="South America"; capital_city="Paramaribo";     capital_lat=5.87;   capital_lng=-55.17;  flag_emoji="🇸🇷" },
      { iso_alpha2="SE"; iso_alpha3="SWE"; name="Sweden";                continent="Europe";        capital_city="Stockholm";      capital_lat=59.33;  capital_lng=18.07;   flag_emoji="🇸🇪" },
      { iso_alpha2="CH"; iso_alpha3="CHE"; name="Switzerland";           continent="Europe";        capital_city="Bern";           capital_lat=46.95;  capital_lng=7.45;    flag_emoji="🇨🇭" },
      { iso_alpha2="SY"; iso_alpha3="SYR"; name="Syria";                 continent="Asia";          capital_city="Damascus";       capital_lat=33.51;  capital_lng=36.29;   flag_emoji="🇸🇾" },
      { iso_alpha2="TW"; iso_alpha3="TWN"; name="Taiwan";                continent="Asia";          capital_city="Taipei";         capital_lat=25.05;  capital_lng=121.53;  flag_emoji="🇹🇼" },
      { iso_alpha2="TJ"; iso_alpha3="TJK"; name="Tajikistan";            continent="Asia";          capital_city="Dushanbe";       capital_lat=38.56;  capital_lng=68.77;   flag_emoji="🇹🇯" },
      { iso_alpha2="TZ"; iso_alpha3="TZA"; name="Tanzania";              continent="Africa";        capital_city="Dodoma";         capital_lat=-6.17;  capital_lng=35.74;   flag_emoji="🇹🇿" },
      { iso_alpha2="TH"; iso_alpha3="THA"; name="Thailand";              continent="Asia";          capital_city="Bangkok";        capital_lat=13.75;  capital_lng=100.52;  flag_emoji="🇹🇭" },
      { iso_alpha2="TL"; iso_alpha3="TLS"; name="Timor-Leste";           continent="Asia";          capital_city="Dili";           capital_lat=-8.56;  capital_lng=125.58;  flag_emoji="🇹🇱" },
      { iso_alpha2="TG"; iso_alpha3="TGO"; name="Togo";                  continent="Africa";        capital_city="Lomé";           capital_lat=6.14;   capital_lng=1.22;    flag_emoji="🇹🇬" },
      { iso_alpha2="TO"; iso_alpha3="TON"; name="Tonga";                 continent="Oceania";       capital_city="Nuku'alofa";     capital_lat=-21.14; capital_lng=-175.22; flag_emoji="🇹🇴" },
      { iso_alpha2="TT"; iso_alpha3="TTO"; name="Trinidad and Tobago";   continent="North America"; capital_city="Port of Spain";  capital_lat=10.65;  capital_lng=-61.52;  flag_emoji="🇹🇹" },
      { iso_alpha2="TN"; iso_alpha3="TUN"; name="Tunisia";               continent="Africa";        capital_city="Tunis";          capital_lat=36.82;  capital_lng=10.18;   flag_emoji="🇹🇳" },
      { iso_alpha2="TR"; iso_alpha3="TUR"; name="Turkey";                continent="Asia";          capital_city="Ankara";         capital_lat=39.92;  capital_lng=32.86;   flag_emoji="🇹🇷" },
      { iso_alpha2="TM"; iso_alpha3="TKM"; name="Turkmenistan";          continent="Asia";          capital_city="Ashgabat";       capital_lat=37.95;  capital_lng=58.38;   flag_emoji="🇹🇲" },
      { iso_alpha2="TV"; iso_alpha3="TUV"; name="Tuvalu";                continent="Oceania";       capital_city="Funafuti";       capital_lat=-8.52;  capital_lng=179.20;  flag_emoji="🇹🇻" },
      { iso_alpha2="UG"; iso_alpha3="UGA"; name="Uganda";                continent="Africa";        capital_city="Kampala";        capital_lat=0.32;   capital_lng=32.58;   flag_emoji="🇺🇬" },
      { iso_alpha2="UA"; iso_alpha3="UKR"; name="Ukraine";               continent="Europe";        capital_city="Kyiv";           capital_lat=50.45;  capital_lng=30.52;   flag_emoji="🇺🇦" },
      { iso_alpha2="AE"; iso_alpha3="ARE"; name="United Arab Emirates";  continent="Asia";          capital_city="Abu Dhabi";      capital_lat=24.47;  capital_lng=54.37;   flag_emoji="🇦🇪" },
      { iso_alpha2="GB"; iso_alpha3="GBR"; name="United Kingdom";        continent="Europe";        capital_city="London";         capital_lat=51.51;  capital_lng=-0.13;   flag_emoji="🇬🇧" },
      { iso_alpha2="US"; iso_alpha3="USA"; name="United States";         continent="North America"; capital_city="Washington D.C."; capital_lat=38.89; capital_lng=-77.04;  flag_emoji="🇺🇸" },
      { iso_alpha2="UY"; iso_alpha3="URY"; name="Uruguay";               continent="South America"; capital_city="Montevideo";     capital_lat=-34.86; capital_lng=-56.17;  flag_emoji="🇺🇾" },
      { iso_alpha2="UZ"; iso_alpha3="UZB"; name="Uzbekistan";            continent="Asia";          capital_city="Tashkent";       capital_lat=41.30;  capital_lng=69.27;   flag_emoji="🇺🇿" },
      { iso_alpha2="VU"; iso_alpha3="VUT"; name="Vanuatu";               continent="Oceania";       capital_city="Port Vila";      capital_lat=-17.73; capital_lng=168.32;  flag_emoji="🇻🇺" },
      { iso_alpha2="VA"; iso_alpha3="VAT"; name="Vatican City";          continent="Europe";        capital_city="Vatican City";   capital_lat=41.90;  capital_lng=12.45;   flag_emoji="🇻🇦" },
      { iso_alpha2="VE"; iso_alpha3="VEN"; name="Venezuela";             continent="South America"; capital_city="Caracas";        capital_lat=10.50;  capital_lng=-66.92;  flag_emoji="🇻🇪" },
      { iso_alpha2="VN"; iso_alpha3="VNM"; name="Vietnam";               continent="Asia";          capital_city="Hanoi";          capital_lat=21.03;  capital_lng=105.85;  flag_emoji="🇻🇳" },
      { iso_alpha2="YE"; iso_alpha3="YEM"; name="Yemen";                 continent="Asia";          capital_city="Sana'a";         capital_lat=15.35;  capital_lng=44.21;   flag_emoji="🇾🇪" },
      { iso_alpha2="ZM"; iso_alpha3="ZMB"; name="Zambia";                continent="Africa";        capital_city="Lusaka";         capital_lat=-15.42; capital_lng=28.28;   flag_emoji="🇿🇲" },
      { iso_alpha2="ZW"; iso_alpha3="ZWE"; name="Zimbabwe";              continent="Africa";        capital_city="Harare";         capital_lat=-17.83; capital_lng=31.05;   flag_emoji="🇿🇼" },
    ]
  };

  /// Initialize countries map from seed data (called once on first deploy)
  public func initFromSeed(countries : Map.Map<Text, Country>) {
    for (p in seedData().values()) {
      let c : Country = {
        iso_alpha2   = p.iso_alpha2;
        iso_alpha3   = p.iso_alpha3;
        name         = p.name;
        continent    = p.continent;
        capital_city = p.capital_city;
        capital_lat  = p.capital_lat;
        capital_lng  = p.capital_lng;
        flag_emoji   = p.flag_emoji;
        var status   = null;
        var notes    = null;
      };
      countries.add(p.iso_alpha2, c);
    };
  };

  /// Return all countries as public array
  public func getAll(countries : Map.Map<Text, Country>) : [CountryPublic] {
    countries.values().map(toPublic).toArray()
  };

  /// Update the status of a country by ISO alpha-2
  public func updateStatus(
    countries : Map.Map<Text, Country>,
    iso       : Text,
    status    : ?Text,
  ) : Bool {
    switch (countries.get(iso)) {
      case null { false };
      case (?c) {
        c.status := status;
        true
      };
    }
  };

  /// Update the notes of a country by ISO alpha-2
  public func updateNotes(
    countries : Map.Map<Text, Country>,
    iso       : Text,
    notes     : Text,
  ) : Bool {
    switch (countries.get(iso)) {
      case null { false };
      case (?c) {
        c.notes := ?notes;
        true
      };
    }
  };
};
