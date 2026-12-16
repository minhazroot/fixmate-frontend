import assert from 'node:assert/strict';
const base=process.env.FIXMATE_TEST_URL||'http://127.0.0.1:3100';
const routes=['/','/services','/services/demo-1','/about','/sign-in','/sign-up','/payment/success','/payment/cancel','/payment/preview','/dashboard/customer','/dashboard/customer/bookings','/dashboard/customer/payments','/dashboard/technician','/dashboard/technician/add-service','/dashboard/technician/my-services','/dashboard/technician/requests','/dashboard/technician/plan','/dashboard/admin','/dashboard/admin/users','/dashboard/admin/services','/dashboard/admin/bookings','/dashboard/admin/transactions','/dashboard/profile'];
for(const route of routes){const res=await fetch(base+route);assert.equal(res.status,200,route);assert((await res.text()).includes('FixMate'),route)}
assert.equal((await fetch(base+'/not-a-real-route')).status,404);
for(const image of ['hero-v2',...Array.from({length:7},(_,i)=>'service-'+i)]){const res=await fetch(base+'/'+image+'.webp');assert.equal(res.status,200);assert.match(res.headers.get('content-type'),/image\/webp/)}
console.log('PASS: 23 page routes, unknown route HTTP 404, 8 local WebP assets served.');
