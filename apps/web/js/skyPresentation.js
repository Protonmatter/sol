import { SKY_LIMITS, validateSkyWork } from "./skyLimits.js";

export function skyRows(bodies,query="",group="all",selected=null) {
  const q=query.trim().toLowerCase();
  return bodies.map(b=>{
    const category=b.name==="Sun"||b.name==="Moon"?"sunmoon":b.kind==="star"?"stars":"planets";
    const matches=group==="all"||group===category||(group==="above"&&b.alt_deg>0)||(group==="below"&&b.alt_deg<=0);
    return {id:b.name,selected:selected===b.name,hidden:!matches||!b.name.toLowerCase().includes(q),className:"sky-row sky-object-row",label:`${b.name} · ${b.alt_deg>0?"Above":"At/below"} geometric horizon · altitude ${b.alt_deg.toFixed(2)}° · azimuth ${b.az_deg.toFixed(2)}°`};
  });
}

export function formatSkyTimeInput(unix,mode="device") {
  const d=new Date(unix*1000),get=part=>d[`${mode==="utc"?"getUTC":"get"}${part}`](),p=n=>String(n).padStart(2,"0");
  return `${String(get("FullYear")).padStart(4,"0")}-${p(get("Month")+1)}-${p(get("Date"))}T${p(get("Hours"))}:${p(get("Minutes"))}`;
}

export function parseSkyTime(text,mode="device") {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(text)) throw new Error("Enter a valid Gregorian date and time");
  const unix=new Date(text+(mode==="utc"?"Z":"")).getTime()/1000;
  validateSkyWork({operation:"snapshot",lat:0,lon:0,elev:0,unix});
  if (formatSkyTimeInput(unix,mode)!==text) throw new Error("Invalid calendar date or nonexistent device-local time; use UTC for an unambiguous instant");
  return unix;
}

// The validated transit is a geometric altitude maximum within the observer's
// mean-solar day. Its civil date can differ from the displayed snapshot date.
export function skyPeakUnix(event) {
  if (event?.calculation_status !== "calculated" || event.occurrence_status !== "occurs"
      || !Number.isFinite(event.jd) || !Number.isFinite(event.altitude_deg)) return null;
  const unix = (event.jd - 2440587.5) * 86400;
  return unix >= SKY_LIMITS.minUnix && unix < SKY_LIMITS.maxUnix ? unix : null;
}

export function formatSkyInstant(unix, mode) {
  return new Date(unix * 1000).toLocaleString([], {
    calendar: "gregory", year: "numeric", month: "short", day: "numeric",
    hour: "2-digit", minute: "2-digit", timeZoneName: "short",
    ...(mode === "utc" ? { timeZone: "UTC" } : {}),
  });
}
