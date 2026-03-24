import * as httpMock from '../../mocks/http';
import { getAuthenticationHeaders } from '../../../src/utils/auth';
import { IntegrationMessageTemplatesApi } from '../../../src/api/integrationMessageTemplates';
import { IntegrationProfileApi } from '../../../src/api/integrationProfile';
import { IntegrationProfilePhotoApi } from '../../../src/api/integrationProfilePhoto';
import { createReadStream } from 'streamifier';
import { testJwt } from '../../mocks/jwt';

const serviceUrl = 'http://some-url.com';
const integrationId = 'integration_123';
const authHeaders = getAuthenticationHeaders({ jwt: testJwt() });

describe('IntegrationMessageTemplates API', () => {
    let httpSpy;
    let api;

    beforeEach(() => {
        httpSpy = httpMock.mock();
        api = new IntegrationMessageTemplatesApi({ serviceUrl, authHeaders });
    });

    afterEach(() => {
        httpMock.restore();
    });

    describe('#create', () => {
        it('should call http', () => {
            const messageTemplate = { name: 'my_template', language: 'en_US' };
            return api.create(integrationId, messageTemplate).then(() => {
                const url = `${serviceUrl}/v1.1/integrations/${integrationId}/messageTemplates`;
                httpSpy.should.have.been.calledWith('POST', url, messageTemplate, authHeaders);
            });
        });

        it('should throw if missing integrationId', () => {
            expect(() => api.create()).to.throw(Error, 'incorrect number of parameters');
        });
    });

    describe('#list', () => {
        it('should call http without query', () => {
            return api.list(integrationId).then(() => {
                const url = `${serviceUrl}/v1.1/integrations/${integrationId}/messageTemplates`;
                httpSpy.should.have.been.calledWith('GET', url, undefined, authHeaders);
            });
        });

        it('should call http with query', () => {
            const query = { limit: 10 };
            return api.list(integrationId, query).then(() => {
                const url = `${serviceUrl}/v1.1/integrations/${integrationId}/messageTemplates`;
                httpSpy.should.have.been.calledWith('GET', url, query, authHeaders);
            });
        });
    });

    describe('#delete', () => {
        it('should call http', () => {
            const templateName = 'my_template';
            return api.delete(integrationId, templateName).then(() => {
                const url = `${serviceUrl}/v1.1/integrations/${integrationId}/messageTemplates/${templateName}`;
                httpSpy.should.have.been.calledWith('DELETE', url, undefined, authHeaders);
            });
        });

        it('should throw if missing templateName', () => {
            expect(() => api.delete(integrationId)).to.throw(Error, 'incorrect number of parameters');
        });
    });
});

describe('IntegrationProfile API', () => {
    let httpSpy;
    let api;

    beforeEach(() => {
        httpSpy = httpMock.mock();
        api = new IntegrationProfileApi({ serviceUrl, authHeaders });
    });

    afterEach(() => {
        httpMock.restore();
    });

    it('should have the photo API', () => {
        api.photo.should.exist;
    });

    describe('#get', () => {
        it('should call http', () => {
            return api.get(integrationId).then(() => {
                const url = `${serviceUrl}/v1.1/integrations/${integrationId}/profile`;
                httpSpy.should.have.been.calledWith('GET', url, undefined, authHeaders);
            });
        });

        it('should throw if missing integrationId', () => {
            expect(() => api.get()).to.throw(Error, 'incorrect number of parameters');
        });
    });

    describe('#update', () => {
        it('should call http', () => {
            const profile = { displayName: 'My Bot' };
            return api.update(integrationId, profile).then(() => {
                const url = `${serviceUrl}/v1.1/integrations/${integrationId}/profile`;
                httpSpy.should.have.been.calledWith('PUT', url, profile, authHeaders);
            });
        });

        it('should throw if profile is missing', () => {
            expect(() => api.update(integrationId, null)).to.throw(Error, 'Must provide profile.');
        });
    });
});

describe('IntegrationProfilePhoto API', () => {
    let httpSpy;
    let api;

    beforeEach(() => {
        httpSpy = httpMock.mock();
        api = new IntegrationProfilePhotoApi({ serviceUrl, authHeaders });
    });

    afterEach(() => {
        httpMock.restore();
    });

    describe('#upload', () => {
        it('should call http', () => {
            const source = createReadStream('photo data');
            return api.upload(integrationId, source).then(() => {
                const url = `${serviceUrl}/v1.1/integrations/${integrationId}/profile/photo`;
                httpSpy.args[0][0].should.equal('PUT');
                httpSpy.args[0][1].should.equal(url);
                httpSpy.args[0][3].should.eql(authHeaders);
            });
        });

        it('should throw if source is missing', () => {
            expect(() => api.upload(integrationId, null)).to.throw(Error, 'Must provide source.');
        });
    });
});
