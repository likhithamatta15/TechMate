import 'dotenv/config';
import test from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../src/app.js';
import SwapRequest from '../src/models/SwapRequest.js';

const uri = process.env.MONGO_URI_TEST;

test('register, request, accept', { skip: !uri && 'set MONGO_URI_TEST' }, async (t) => {
  assert.ok(uri.endsWith('_test'), 'test database name must end with _test');
  await mongoose.connect(uri);
  t.after(() => mongoose.disconnect());
  await mongoose.connection.dropDatabase();
  await SwapRequest.init();

  const make = async (name, skill) => {
    const { body } = await request(app).post('/api/auth/register')
      .send({ name, email: `${name}@x.com`, password: 'password123', college: 'ABC' }).expect(201);
    const h = { Authorization: `Bearer ${body.token}` };
    await request(app).put('/api/users/me').set(h)
      .send({ name, college: 'ABC', year: 2, skillsOffered: [skill], skillsWanted: [] }).expect(200);
    return { h, id: body.user._id };
  };
  const asha = await make('asha', 'react');
  const ravi = await make('ravi', 'java');

  await request(app).get('/api/users').expect(401);
  const { body } = await request(app).post('/api/requests').set(asha.h)
    .send({ to: ravi.id, offeredSkill: 'react', wantedSkill: 'java' }).expect(201);
  await request(app).patch(`/api/requests/${body._id}`).set(asha.h).send({ status: 'accepted' }).expect(404);
  await request(app).patch(`/api/requests/${body._id}`).set(ravi.h).send({ status: 'accepted' }).expect(200);
  const list = await request(app).get('/api/requests').set(asha.h).expect(200);
  assert.equal(list.body[0].to.email, 'ravi@x.com');
});
