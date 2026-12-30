import test from "node:test";
import assert from "node:assert/strict";
import nodemailer from "nodemailer";
import { POST } from "../src/app/api/booking/route.ts";
const req=(data, origin="https://www.reidpoole.com") => new Request("https://www.reidpoole.com/api/booking",{method:"POST",headers:{origin,"content-type":"application/json"},body:JSON.stringify(data)});
const valid={service:"Live performance", name:"Test User", email:"test@example.com", details:"Testing the form locally, no email sent."};
test("reject origin mismatch, malformed fields, oversized payload; honeypot succeeds silently",async()=>{
 assert.equal((await POST(req(valid,"https://wrong.example"))).status,403);
 assert.equal((await POST(req({name:"x"}))).status,400);
 assert.equal((await POST(req({...valid,details:"a".repeat(21000)}))).status,413);
 assert.equal((await POST(req({website:"bot"}))).status,200);
});
test("admin accepted but receipt fails; successful retry does not send duplicate",async(t)=>{
 process.env.BOOKING_EMAIL_USERNAME="fake@example.com"; process.env.BOOKING_EMAIL_PASSWORD="fake";
 const mail=[];
 t.mock.method(nodemailer,"createTransport",()=>({sendMail:async m=>{mail.push(m);if(mail.length===2)throw Error("mock receipt failure");}}));
 assert.equal((await POST(req(valid))).status,200);
 assert.equal((await POST(req(valid))).status,200);
 assert.equal(mail.length,2);
});
