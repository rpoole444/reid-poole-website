import test from "node:test";
import assert from "node:assert/strict";
import { normalizeSchedule, mountainDay, displayTime, displayDate } from "../src/lib/gig-events.ts";
const example = { id: 5, title:"A real show", date:"2027-02-13T00:00:00.000Z", start_time:"19:30:00", venue_name:"Venue", slug:"live-show" };
test("only well-formed upcoming rows; sorted, deduped, Mountain civil date",()=>{
 const result=normalizeSchedule({events:[example,{...example,id:6,date:"2027-02-12",start_time:null},{...example,id:7,date:"2026-12-28"},{...example,id:8,status:"cancelled"},{...example,id:9,approved:false},{...example},{...example,id:10,slug:null},null]}, "2027-01-01");
 assert.deepEqual(result.map(e=>e.id),[6,5]); assert.equal(result[1].date,"2027-02-13"); assert.equal(result[1].time,"19:30"); assert.equal(result[1].url,"https://app.alpinegrooveguide.com/eventRouter/live-show"); assert.equal(result[0].time,null);
});
test("Mountain day does not shift early evening to tomorrow",()=>assert.equal(mountainDay(new Date("2027-01-02T03:30:00Z")),"2027-01-01"));
test("missing times never fabricated",()=>{assert.equal(displayTime(null),"Time to be announced");assert.equal(displayTime("00:30"),"12:30 AM MT");assert.equal(displayDate("2027-02-13"),"Sat, Feb 13");});
test("empty schedule distinct from malformed response",()=>{assert.deepEqual(normalizeSchedule({events:[]}),[]);assert.throws(()=>normalizeSchedule({events:null}));});
