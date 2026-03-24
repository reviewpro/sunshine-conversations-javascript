import * as httpMock from '../../mocks/http';
import { getAuthenticationHeaders } from '../../../src/utils/auth';
import { IntegrationsApi } from '../../../src/api/integrations';
import { testJwt } from '../../mocks/jwt';

describe('Integrations API', () => {
    const serviceUrl = 'http://some-url.com';
    const missingParams = 'incorrect number of parameters';
    const authHeaders = getAuthenticationHeaders({
        jwt: testJwt()
    });
    const scope = 'account';
    const appId = 'appid_12345';
    let httpSpy;
    let api;

    beforeEach(() => {
        httpSpy = httpMock.mock();
        api = new IntegrationsApi({serviceUrl, authHeaders, scope});
    });

    afterEach(() => {
        httpMock.restore();
    });

    describe('#create', () => {
        it('should throw if props are not provided', () => {
            expect(() => api.create(appId)).to.throw(Error, missingParams);
        });

        it('should throw if props are empty', () => {
            expect(() => api.create(appId, {})).to.throw(Error, 'props missing required field type');
        });

        describe('web messenger', () => {
            it('should call http', () => {
                const props = {
                    type: 'web',
                    integrationOrder: [
                        '59fc8466260f48003505228b',
                        '59d79780481d34002b7d3617'
                    ],
                    businessName: 'foo',
                    brandColor: '00ff00',
                    conversationColor: 'dd00ee',
                    actionColor: 'eeff00',
                    displayStyle: 'button',
                    businessIconUrl: 'https://pbs.twimg.com/media/CtooA-VWIAAViqN.jpg',
                    buttonIconUrl: 'https://pbs.twimg.com/media/CtooA-VWIAAViqN.jpg'
                };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });
        });

        describe('messenger', () => {
            it('should throw if missing required params', () => {
                const invalid = {
                    type: 'messenger'
                };
                expect(() => api.create(appId, invalid)).to.throw(Error, 'integration has missing required keys: pageAccessToken, appId, appSecret');
            });

            it('should call http', () => {
                const props = {
                    type: 'messenger',
                    pageAccessToken: 'foo',
                    appId: 'bar',
                    appSecret: 'baz'
                };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });
        });

        describe('twitter', () => {
            it('should throw if missing required params', () => {
                const invalid = {
                    type: 'twitter'
                };
                expect(() => api.create(appId, invalid)).to.throw(Error, 'integration has missing required keys: consumerKey, consumerSecret, accessTokenKey, accessTokenSecret');
            });

            it('should call http', () => {
                const props = {
                    tier: 'premium',
                    envName: 'env-beta',
                    type: 'twitter',
                    consumerKey: 'foo',
                    consumerSecret: 'bar',
                    accessTokenKey: 'baz',
                    accessTokenSecret: 'schwifty'
                };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });
        });

        describe('mailgun', () => {
            it('should throw if missing required params', () => {
                const invalid = {
                    type: 'mailgun'
                };
                expect(() => api.create(appId, invalid)).to.throw(Error, 'integration has missing required keys: apiKey, domain, incomingAddress');
            });

            it('should call http', () => {
                const props = {
                    type: 'mailgun',
                    apiKey: 'foo',
                    domain: 'bar',
                    incomingAddress: 'baz'
                };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });
        });

        describe('twilio', () => {
            it('should throw if missing required params', () => {
                const invalid = {
                    type: 'twilio'
                };
                expect(() => api.create(appId, invalid)).to.throw(Error, 'integration has missing required keys: accountSid, authToken, phoneNumberSid');
            });

            it('should call http', () => {
                const props = {
                    type: 'twilio',
                    accountSid: 'foo',
                    authToken: 'bar',
                    phoneNumberSid: 'baz'
                };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });
        });

        describe('telegram', () => {
            it('should throw if missing required params', () => {
                const invalid = {
                    type: 'telegram'
                };
                expect(() => api.create(appId, invalid)).to.throw(Error, 'integration has missing required keys: token');
            });

            it('should call http', () => {
                const props = {
                    type: 'telegram',
                    token: 'foo'
                };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });
        });

        describe('line', () => {
            it('should call http without required params', () => {
                const props = {
                    type: 'line'
                };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });

            it('should call http', () => {
                const props = {
                    type: 'line',
                    channelAccessToken: 'foo',
                    channelSecret: 'bar'
                };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });
        });

        describe('viber', () => {
            it('should throw if missing required params', () => {
                const invalid = {
                    type: 'viber'
                };
                expect(() => api.create(appId, invalid)).to.throw(Error, 'integration has missing required keys: token');
            });

            it('should call http', () => {
                const props = {
                    type: 'viber',
                    token: 'foo'
                };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });
        });

        describe('wechat', () => {
            it('should throw if missing required params', () => {
                const invalid = {
                    type: 'wechat'
                };
                expect(() => api.create(appId, invalid)).to.throw(Error, 'integration has missing required keys: appId, appSecret');
            });

            it('should call http', () => {
                const props = {
                    type: 'wechat',
                    appId: 'foo',
                    appSecret: 'bar'
                };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });

            it('should call http with optional props', () => {
                const props = {
                    type: 'wechat',
                    appId: 'foo',
                    appSecret: 'bar',
                    encodingAesKey: 'baz'
                };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });
        });

        describe('fcm', () => {
            it('should throw if missing required params', () => {
                const invalid = {
                    type: 'fcm'
                };

                expect(() => api.create(appId, invalid)).to.throw(Error, 'integration has missing required keys: serverKey, senderId');
            });

            it('should call http', () => {
                const props = {
                    type: 'fcm',
                    serverKey: 'yay',
                    senderId: 'woo'
                };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });
        });

        describe('apn', () => {
            it('should throw if missing required params', () => {
                const invalid = {
                    type: 'apn'
                };

                expect(() => api.create(appId, invalid)).to.throw(Error, 'integration has missing required keys: certificate');
            });

            it('should call http', () => {
                const props = {
                    type: 'apn',
                    certificate: 'yay'
                };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });

            it('should call http with optional props', () => {
                const props = {
                    type: 'apn',
                    certificate: 'yay',
                    password: 'oooooh',
                    autoUpdateBadge: true
                };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });

            it('should throw an error if the property types are wrong', () => {
                const props = {
                    type: 'apn',
                    certificate: {},
                    autoUpdateBadge: 12345,
                    password: false
                };

                const expectedTypes = [{
                    name: 'certificate',
                    type: 'string'
                }, {
                    name: 'autoUpdateBadge',
                    type: 'boolean'
                }, {
                    name: 'password',
                    type: 'string'
                }];

                expect(() => api.create(appId, props)).to.throw(Error, `integration has invalid types: ${JSON.stringify(expectedTypes)}`);
            });
        });
        describe('messagebird', () => {
            it('should throw if missing required params', () => {
                expect(() => api.create(appId, { type: 'messagebird' })).to.throw(Error, 'integration has missing required keys: accessKey, originator');
            });

            it('should call http', () => {
                const props = { type: 'messagebird', accessKey: 'foo', originator: 'bar' };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });
        });

        describe('whatsapp', () => {
            it('should call http without required params', () => {
                const props = { type: 'whatsapp' };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });

            it('should call http with optional params', () => {
                const props = { type: 'whatsapp', deploymentId: 'dep1', displayName: 'WA Bot' };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });
        });

        describe('apple', () => {
            it('should throw if missing required params', () => {
                expect(() => api.create(appId, { type: 'apple' })).to.throw(Error, 'integration has missing required keys: businessId, apiSecret, mspId');
            });

            it('should call http', () => {
                const props = { type: 'apple', businessId: 'foo', apiSecret: 'bar', mspId: 'baz' };
                return api.create(appId, props).then(() => {
                    const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                    httpSpy.should.have.been.calledWith('POST', url, props, authHeaders);
                });
            });
        });

        it('should throw for unrecognized type', () => {
            expect(() => api.create(appId, { type: 'unknown' })).to.throw(Error, 'Unrecognized type: unknown');
        });
    });


    describe('#list', () => {
        it('should call http', () => {
            return api.list(appId).then(() => {
                const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                httpSpy.should.have.been.calledWith('GET', url, {}, authHeaders);
            });
        });

        it('should accept types string', () => {
            const types = 'type1,type2';
            return api.list(appId, types).then(() => {
                const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                httpSpy.should.have.been.calledWith('GET', url, {
                    types
                }, authHeaders);
            });
        });

        it('should accept types array', () => {
            const types = ['type1', 'type2'];
            return api.list(appId, types).then(() => {
                const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                httpSpy.should.have.been.calledWith('GET', url, {
                    types: 'type1,type2'
                }, authHeaders);
            });
        });

        it('should accept limit and offset', () => {
            return api.list(appId, undefined, 10, 5).then(() => {
                const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                httpSpy.should.have.been.calledWith('GET', url, { limit: 10, offset: 5 }, authHeaders);
            });
        });

        it('should throw if limit is not a number', () => {
            expect(() => api.list(appId, undefined, 'bad')).to.throw(Error, 'limit must be a number');
        });

        it('should throw if offset is not a number', () => {
            expect(() => api.list(appId, undefined, undefined, 'bad')).to.throw(Error, 'offset must be a number');
        });

        it('should filter non-string values from types array', () => {
            return api.list(appId, ['type1', 123, 'type2']).then(() => {
                const url = `${serviceUrl}/v1.1/apps/${appId}/integrations`;
                httpSpy.should.have.been.calledWith('GET', url, { types: 'type1,type2' }, authHeaders);
            });
        });
    });

    describe('#get', () => {
        it('should call http', () => {
            const integrationId = 'integration_123456';
            return api.get(appId, integrationId).then(() => {
                const url = `${serviceUrl}/v1.1/apps/${appId}/integrations/${integrationId}`;
                httpSpy.should.have.been.calledWith('GET', url, undefined, authHeaders);
            });
        });

        it('should throw if missing integrationId', () => {
            expect(() => api.get(appId)).to.throw(Error, missingParams);
        });
    });

    describe('#update', () => {
        it('should call http', () => {
            const integrationId = 'integration_123456';
            return api.update(appId, integrationId, {}).then(() => {
                const url = `${serviceUrl}/v1.1/apps/${appId}/integrations/${integrationId}`;
                httpSpy.should.have.been.calledWith('PUT', url, {}, authHeaders);
            });
        });

        it('should throw error if missing integrationId', () => {
            expect(() => api.update(appId)).to.throw(Error, missingParams);
        });
    });

    describe('#delete', () => {
        it('should call http', () => {
            const integrationId = 'integration_123456';
            return api.delete(appId, integrationId).then(() => {
                const url = `${serviceUrl}/v1.1/apps/${appId}/integrations/${integrationId}`;
                httpSpy.should.have.been.calledWith('DELETE', url, undefined, authHeaders);
            });
        });

        it('should throw error if missing integrationId', () => {
            expect(() => api.delete(appId)).to.throw(Error, missingParams);
        });
    });
});
