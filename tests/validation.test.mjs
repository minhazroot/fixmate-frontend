import test from 'node:test';
import assert from 'node:assert/strict';
import {safeReturn,validPhone,normalizeCatalogQuery,localDate} from '../src/lib/validation.ts';
test('return URL remains on the FixMate origin',()=>{for(const p of ['//evil.example','/..//evil.example','https://evil.example','/'+String.fromCharCode(92)+'evil.example','/sign-in','/sign-up'])assert.equal(safeReturn(p,'/dashboard/customer'),'/dashboard/customer');assert.equal(safeReturn('/services?category=AC','/'),'/services?category=AC')});
test('phone validates length and characters',()=>{assert(validPhone('+8801712345678'));assert(!validPhone('abc'));assert(!validPhone('123'))});
test('catalog defaults for invalid filters',()=>{assert.deepEqual(normalizeCatalogQuery(new URLSearchParams('category=bad&sort=bad&page=Infinity&serviceMode=bad'),['AC']),{search:'',category:'',mode:'',sort:'newest',page:1});assert.equal(normalizeCatalogQuery(new URLSearchParams('category=AC&page=2'),['AC']).page,2)});
test('Dhaka local date uses ISO format',()=>assert.match(localDate(),/^\d{4}-\d{2}-\d{2}$/));
