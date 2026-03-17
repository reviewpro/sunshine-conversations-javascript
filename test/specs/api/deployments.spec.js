import * as httpMock from '../../mocks/http';
import { getAuthenticationHeaders } from '../../../src/utils/auth';
import { DeploymentsApi } from '../../../src/api/deployments';
import { testJwt } from '../../mocks/jwt';

describe('Deployments API', () => {
    const serviceUrl = 'http://some-url.com';
    const deploymentId = 'deployment_123';
    const authHeaders = getAuthenticationHeaders({ jwt: testJwt() });
    let httpSpy;
    let api;

    beforeEach(() => {
        httpSpy = httpMock.mock();
        api = new DeploymentsApi({ serviceUrl, authHeaders });
    });

    afterEach(() => {
        httpMock.restore();
    });

    describe('#create', () => {
        it('should throw if props are not provided', () => {
            expect(() => api.create({})).to.throw(Error, 'props missing required field hosting');
        });

        it('should throw if hosting type is unrecognized', () => {
            expect(() => api.create({ hosting: 'unknown' })).to.throw(Error, 'Unrecognized type: unknown');
        });

        describe('smooch hosting', () => {
            it('should call http', () => {
                const props = { hosting: 'smooch' };
                return api.create(props).then(() => {
                    const url = `${serviceUrl}/v1.1/whatsapp/deployments`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });

            it('should call http with optional callbackUrl', () => {
                const props = { hosting: 'smooch', callbackUrl: 'https://example.com/cb' };
                return api.create(props).then(() => {
                    const url = `${serviceUrl}/v1.1/whatsapp/deployments`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });
        });

        describe('self hosting', () => {
            it('should throw if missing required params', () => {
                expect(() => api.create({ hosting: 'self' })).to.throw(Error, 'deployment has missing required keys: baseUrl, username, password');
            });

            it('should call http', () => {
                const props = { hosting: 'self', baseUrl: 'https://example.com', username: 'user', password: 'pass' };
                return api.create(props).then(() => {
                    const url = `${serviceUrl}/v1.1/whatsapp/deployments`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });

            it('should throw if invalid types', () => {
                expect(() => api.create({ hosting: 'self', baseUrl: 123, username: 'user', password: 'pass' }))
                    .to.throw(Error, 'deployment has invalid types');
            });
        });
    });

    describe('#list', () => {
        it('should call http', () => {
            return api.list().then(() => {
                const url = `${serviceUrl}/v1.1/whatsapp/deployments`;
                httpSpy.should.have.been.calledWith('GET', url, undefined, authHeaders);
            });
        });
    });

    describe('#get', () => {
        it('should call http', () => {
            return api.get(deploymentId).then(() => {
                const url = `${serviceUrl}/v1.1/whatsapp/deployments/${deploymentId}`;
                httpSpy.should.have.been.calledWith('GET', url, undefined, authHeaders);
            });
        });

        it('should throw if missing deploymentId', () => {
            expect(() => api.get()).to.throw(Error, 'incorrect number of parameters');
        });
    });

    describe('#activate', () => {
        const verifiedNameCertificate = 'cert';
        const phoneNumber = '+15145551234';

        it('should call http with sms method', () => {
            return api.activate(deploymentId, verifiedNameCertificate, phoneNumber, 'sms').then(() => {
                const url = `${serviceUrl}/v1.1/whatsapp/deployments/${deploymentId}/activate`;
                httpSpy.should.have.been.calledWith('POST', url, { verifiedNameCertificate, phoneNumber, method: 'sms' }, authHeaders);
            });
        });

        it('should call http with voice method', () => {
            return api.activate(deploymentId, verifiedNameCertificate, phoneNumber, 'voice').then(() => {
                const url = `${serviceUrl}/v1.1/whatsapp/deployments/${deploymentId}/activate`;
                httpSpy.should.have.been.calledWith('POST', url, { verifiedNameCertificate, phoneNumber, method: 'voice' }, authHeaders);
            });
        });

        it('should throw if missing verifiedNameCertificate', () => {
            expect(() => api.activate(deploymentId, null, phoneNumber, 'sms')).to.throw(Error, 'Must provide a verifiedNameCertificate to activate your deployment.');
        });

        it('should throw if missing phoneNumber', () => {
            expect(() => api.activate(deploymentId, verifiedNameCertificate, null, 'sms')).to.throw(Error, 'Must provide a phoneNumber to activate your deployment.');
        });

        it('should throw if missing method', () => {
            expect(() => api.activate(deploymentId, verifiedNameCertificate, phoneNumber, null)).to.throw(Error, 'Must provide a method to activate your deployment.');
        });

        it('should throw if method is invalid', () => {
            expect(() => api.activate(deploymentId, verifiedNameCertificate, phoneNumber, 'fax')).to.throw(Error, 'method must be either voice or sms.');
        });
    });

    describe('#confirmCode', () => {
        it('should call http', () => {
            return api.confirmCode(deploymentId, 'ABC123').then(() => {
                const url = `${serviceUrl}/v1.1/whatsapp/deployments/${deploymentId}/code/confirm`;
                httpSpy.should.have.been.calledWith('POST', url, { code: 'ABC123' }, authHeaders);
            });
        });

        it('should throw if missing code', () => {
            expect(() => api.confirmCode(deploymentId, null)).to.throw(Error, 'Must provide a code to confirm your phone number.');
        });
    });

    describe('#delete', () => {
        it('should call http', () => {
            return api.delete(deploymentId).then(() => {
                const url = `${serviceUrl}/v1.1/whatsapp/deployments/${deploymentId}`;
                httpSpy.should.have.been.calledWith('DELETE', url, undefined, authHeaders);
            });
        });

        it('should throw if missing deploymentId', () => {
            expect(() => api.delete()).to.throw(Error, 'incorrect number of parameters');
        });
    });
});
