"""Requires Python Playwright + Chromium; run mock-api.py and frontend on port 3100."""
from playwright.sync_api import sync_playwright,expect
import os
base='http://localhost:3100'
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 context=browser.new_context()
 page=context.new_page()
 page.set_default_timeout(12000)
 errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
 def go(path):page.goto(base+path,wait_until='domcontentloaded')
 def login(role):
  go('/sign-in');page.get_by_label('Email').fill(role+'@fixmate.demo');page.get_by_label('Password').fill('DemoTest123');page.get_by_role('button',name='Sign in',exact=True).click();expect(page).to_have_url(base+'/dashboard/'+role);expect(page.get_by_role('heading',name='Welcome, '+{'customer':'Customer','technician':'Tech','admin':'Admin'}[role])).to_be_visible()
 def logout():
  page.get_by_role('button',name='Sign out',exact=True).click();expect(page).to_have_url(base+'/')
 go('/');expect(page.get_by_text('AC diagnostics',exact=True)).to_be_visible()
 go('/services?category=AC');expect(page.get_by_text('AC diagnostics',exact=True)).to_be_visible();page.get_by_label('Category').select_option('TV');expect(page.get_by_text('No matching services')).to_be_visible();page.reload();expect(page.get_by_label('Category')).to_have_value('TV')
 login('customer');go('/dashboard/admin');expect(page).to_have_url(base+'/dashboard/customer')
 go('/services/000000000000000000000001');page.get_by_role('button',name='Request repair').click();page.get_by_label('Phone').fill('01712345678');page.get_by_label('Address').fill('Dhaka city address');page.get_by_label('Preferred date').fill('2099-01-01');page.get_by_label('Problem description').fill('Air conditioner is not cooling properly');page.get_by_role('button',name='Send request').click();expect(page).to_have_url(base+'/dashboard/customer/bookings');expect(page.get_by_text('AC diagnostics',exact=True)).to_be_visible()
 page.reload();expect(page.get_by_text('AC diagnostics',exact=True)).to_be_visible();logout()
 login('technician');go('/dashboard/technician/requests');page.get_by_role('button',name='Accept',exact=True).click();page.get_by_role('button',name='Start work').click();page.get_by_role('button',name='Mark completed').click();page.get_by_label('Final amount (USD)').fill('42.50');page.get_by_role('button',name='Complete',exact=True).click();expect(page.get_by_text('$42.50',exact=True)).to_be_visible();logout()
 login('customer');go('/dashboard/customer/bookings');page.get_by_role('button',name='Pay now').click();expect(page.get_by_role('heading',name='Payment successful')).to_be_visible();expect(page.get_by_text('$42.50',exact=True)).to_be_visible();go('/dashboard/customer/bookings');page.get_by_role('button',name='Write review').click();page.get_by_label('Review',exact=True).fill('Excellent test service');page.get_by_role('button',name='Save review').click();expect(page.get_by_text('5/5 ★ · Reviewed')).to_be_visible();logout()
 login('admin');go('/dashboard/admin/transactions');expect(page.get_by_text('fixture_intent',exact=True)).to_be_visible()
 assert not errs,errs
 print('PASS: mock API home, filters/reload, role redirect, sign in/out, booking, reload session, status pipeline, payment verification, review, admin transaction')
 browser.close()
