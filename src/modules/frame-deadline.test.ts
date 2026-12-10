import {test} from 'node:test'
import assert from 'node:assert/strict'
import {frameDeadline} from './frame-deadline'

test('an offscreen lazy frame has no running handshake deadline', t => {
 t.mock.timers.enable({apis:['setTimeout']})
 let failures=0
 const deadline=frameDeadline(()=>failures++)
 t.mock.timers.tick(30000)
 assert.equal(failures,0)
 deadline.start()
 t.mock.timers.tick(9999);assert.equal(failures,0)
 t.mock.timers.tick(1);assert.equal(failures,1)
})

test('early ready, repeated visibility and disposal cannot create false timeouts', t => {
 t.mock.timers.enable({apis:['setTimeout']})
 let failures=0
 const ready=frameDeadline(()=>failures++)
 ready.finish();ready.start()
 const visible=frameDeadline(()=>failures++)
 visible.start();t.mock.timers.tick(9000);visible.start();visible.finish()
 const removed=frameDeadline(()=>failures++)
 removed.start();removed.dispose()
 t.mock.timers.tick(30000);assert.equal(failures,0)
})
