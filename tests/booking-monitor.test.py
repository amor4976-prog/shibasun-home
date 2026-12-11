import importlib.util,unittest,json,datetime
from unittest.mock import patch
spec=importlib.util.spec_from_file_location('monitor','.github/monitor/booking_health.py')
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class Response:
 status=200
 def __init__(self,data,headers=None): self.data=json.dumps(data).encode();self.headers=headers or {}
 def read(self,*args):return self.data
 def __enter__(self):return self
 def __exit__(self,*args):pass
class Tests(unittest.TestCase):
 def test_heartbeat_fresh_and_stale(self):
  for hours,ok in [(1,True),(5,False),(-1,False)]:
   data={'checkedAt':(datetime.datetime.now(datetime.timezone.utc)-datetime.timedelta(hours=hours)).isoformat(),'fresh':True,'healthy':True}
   with patch.object(m.urllib.request,'urlopen',return_value=Response(data)),patch.object(m.time,'sleep'):
    self.assertEqual(m.probe('https://shibagram.onrender.com/api/public/booking-health')['ok'],ok)
 def test_proxy_requires_marker(self):
  for headers,ok in [({},False),({'X-Booking-Route':'same-origin-v1'},True)]:
   with patch.object(m.urllib.request,'urlopen',return_value=Response({'slots':[]},headers)),patch.object(m.time,'sleep'):
    self.assertEqual(m.probe(m.BASE+'/api/public/slots')['ok'],ok)
 def test_direct_requires_cors(self):
  for headers,ok in [({},False),({'Access-Control-Allow-Origin':'*'},True)]:
   with patch.object(m.urllib.request,'urlopen',return_value=Response({'slots':[]},headers)),patch.object(m.time,'sleep'):
    self.assertEqual(m.probe('https://shibagram.onrender.com/api/public/slots')['ok'],ok)
 def test_transitions(self):
  self.assertEqual(m.transition(None,None),'unchanged');self.assertEqual(m.transition(None,'x'),'failed')
  self.assertEqual(m.transition('x','x'),'unchanged');self.assertEqual(m.transition('x',None),'recovered')
unittest.main()
