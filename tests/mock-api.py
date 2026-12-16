"""Local contract fixture only. Never deploy or use as a backend."""
from http.server import ThreadingHTTPServer,BaseHTTPRequestHandler
import json,urllib.parse
from datetime import date
users=[dict(_id='1',name='Customer Test',email='customer@fixmate.demo',role='customer'),dict(_id='2',name='Tech Test',email='technician@fixmate.demo',role='technician'),dict(_id='3',name='Admin Test',email='admin@fixmate.demo',role='admin')]
services=[dict(_id='000000000000000000000001',title='AC diagnostics',category='AC',description='Complete air conditioner diagnostics.',image='/service-2.webp',basePrice=35,estimatedDuration='2 hours',serviceMode='Home Visit',serviceArea='Dhaka',technicianName='Tech Test',technicianEmail=users[1]['email'],approvalStatus='approved',isAvailable=True,createdAt='2026-01-01',reviews=[],averageRating=None)]
bookings=[]
payments=[]
class H(BaseHTTPRequestHandler):
 def output(self,code,data,cookie=None):
  self.send_response(code);self.send_header('Access-Control-Allow-Origin',self.headers.get('Origin','http://localhost:3100'));self.send_header('Access-Control-Allow-Credentials','true');self.send_header('Access-Control-Allow-Headers','Content-Type,Authorization');self.send_header('Access-Control-Allow-Methods','GET,POST,PATCH,DELETE,OPTIONS');self.send_header('Content-Type','application/json')
  if cookie:self.send_header('Set-Cookie',cookie)
  self.end_headers();self.wfile.write(json.dumps(data).encode())
 def handle_request(self):
  path=urllib.parse.urlparse(self.path).path;q=urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
  raw=self.rfile.read(int(self.headers.get('Content-Length','0')));body=json.loads(raw or b'{}') if 'application/json' in self.headers.get('Content-Type','') else {}
  method=self.command
  cookie=self.headers.get('Cookie','');u=next((u for u in users if 'fixture='+u['_id'] in cookie),None)
  if path=='/api/auth/token':return self.output(200,{'token':'fixture-'+u['_id'],'expiresIn':900,'user':u}) if u else self.output(401,{'message':'Sign in first'})
  if path in ['/api/auth/sign-in/email','/api/auth/sign-up/email']:
   u=next((u for u in users if u['email']==body['email']),None)
   if not u:return self.output(400,{'message':'Unknown fixture user'})
   return self.output(200,{'user':u},'fixture='+u['_id']+'; Path=/; HttpOnly; SameSite=Lax')
  if path=='/api/auth/sign-out':return self.output(200,{'success':True},'fixture=; Path=/; Max-Age=0')
  if path=='/api/services' and method=='GET':
   result=[s for s in services if s['approvalStatus']=='approved' and s['isAvailable'] and (not q.get('category') or s['category']==q['category'][0]) and (not q.get('search') or q['search'][0].lower() in s['title'].lower())];return self.output(200,dict(data=result,total=len(result),page=1,limit=9,totalPages=int(bool(result))))
  if path.startswith('/api/services/') and path!='/api/services/my' and method=='GET':
   s=next((s for s in services if s['_id']==path.split('/')[-1] and s['approvalStatus']=='approved' and s['isAvailable']),None)
   return self.output(200,{**s,'technician':{'name':'Tech Test','area':'Dhaka','bio':'Fixture technician'}}) if s else self.output(404,{'message':'Not found'})
  if not u or self.headers.get('Authorization')!='Bearer fixture-'+u['_id']:return self.output(401,{'message':'Unauthorized'})
  if path=='/api/bookings' and method=='POST':
   s=services[0];b=dict(_id='000000000000000000000002',**body,serviceTitle=s['title'],serviceImage=s['image'],category=s['category'],basePrice=s['basePrice'],technicianName=s['technicianName'],technicianEmail=s['technicianEmail'],customerName=u['name'],customerEmail=u['email'],status='requested',paymentStatus='unpaid',finalAmount=s['basePrice']);bookings.append(b);return self.output(201,b)
  if path.endswith('/status') and method=='PATCH':
   b=bookings[0];b.update(body);return self.output(200,b)
  if path.endswith('/cancel') and method=='PATCH':
   bookings[0]['status']='cancelled';return self.output(200,bookings[0])
  if path in ['/api/bookings/my','/api/bookings/technician','/api/admin/bookings']:return self.output(200,bookings)
  if path in ['/api/payments/my','/api/admin/payments']:return self.output(200,payments)
  if path in ['/api/services/my','/api/admin/services']:return self.output(200,services)
  if path=='/api/admin/users':return self.output(200,users)
  if path=='/api/users/profile' and method=='PATCH':u.update(body);return self.output(200,u)
  if path=='/api/payments/create-checkout-session':return self.output(200,{'url':'http://localhost:3100/payment/success?session_id=cs_test_fixture','sessionId':'cs_test_fixture'})
  if path=='/api/payments/verify':
   b=bookings[0];b['paymentStatus']='paid';p=dict(_id='fixture-payment',bookingId=b['_id'],serviceTitle=b['serviceTitle'],customerName=b['customerName'],customerEmail=b['customerEmail'],technicianName=b['technicianName'],technicianEmail=b['technicianEmail'],amount=b['finalAmount'],currency='usd',transactionId='fixture_intent',stripeSessionId='cs_test_fixture',paymentStatus='paid',paidAt='2026-01-01');payments[:]=[p];return self.output(200,p)
  if path.endswith('/review'):
   bookings[0].update(body);return self.output(200,bookings[0])
  return self.output(404,{'message':'Fixture route missing: '+path})
 do_GET=do_POST=do_PATCH=do_DELETE=handle_request
 def do_OPTIONS(self):self.output(200,{})
if __name__=='__main__':ThreadingHTTPServer(('127.0.0.1',5000),H).serve_forever()
