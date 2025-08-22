/**
 * Sample Integration Test for API Endpoint
 * Using Mocha and Chai
 */

const chai = require('chai');
const chaiHttp = require('chai-http');
const app = require('../../src/backend/app');
const expect = chai.expect;

chai.use(chaiHttp);

describe('GET /api/tasks', () => {
  it('should return list of tasks', (done) => {
    chai.request(app)
      .get('/api/tasks')
      .end((err, res) => {
        expect(res).to.have.status(200);
        expect(res.body).to.be.an('array');
        done();
      });
  });
});
