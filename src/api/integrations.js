import { BaseApi } from './base';
import { IntegrationMenuApi } from './integrationMenu';
import { IntegrationMessageTemplatesApi } from './integrationMessageTemplates';
import { IntegrationProfileApi } from './integrationProfile';
import smoochMethod from '../utils/smoochMethod';

function transformProps(val) {
    if (typeof val === 'string') {
        return {
            name: val,
            type: 'string'
        };
    }

    return val;
}

/**
 * Integration API properties
 * @typedef IntegrationProps
 */
function IntegrationType(required, optional = []) {
    this.required = required.map(transformProps);
    this.optional = optional.map(transformProps);
}

IntegrationType.prototype.validate = function(props) {
    const missing = this.required.filter((field) => {
        if (Array.isArray(field)) {
            return !field.some((subfield) => props[subfield]);
        }
        return !props[field.name];
    });

    if (missing.length > 0) {
        const keys = missing.map((val) => {
            if (Array.isArray(val)) {
                return `(${val.join(' or ')})`;
            }
            return val.name;
        });

        throw new Error(`integration has missing required keys: ${keys.join(', ')}`);
    }

    const both = [...this.required, ...this.optional];
    const invalid = [];

    both.forEach(function(val) {
        if (props[val.name] !== undefined && typeof props[val.name] !== val.type) {
            invalid.push(val);
        }
    });

    if (invalid.length > 0) {
        throw new Error(`integration has invalid types: ${JSON.stringify(invalid)}`);
    }
};

const integrations = {
    web: new IntegrationType([], ['brandColor', 'conversationColor', 'actionColor', 'displayStyle', 'businessName', 'businessIconUrl', 'buttonIconUrl', {
        name: 'integrationOrder',
        type: 'object'
    }]),
    messenger: new IntegrationType(['pageAccessToken', 'appId', 'appSecret'], ['displayName']),
    twilio: new IntegrationType(['accountSid', 'authToken', 'phoneNumberSid'], ['displayName']),
    messagebird: new IntegrationType(['accessKey', 'originator'], ['displayName', 'signingKey']),
    telegram: new IntegrationType(['token'], ['displayName']),
    line: new IntegrationType([], ['channelAccessToken', 'channelId', 'channelSecret', 'displayName', 'qrCodeUrl']),
    viber: new IntegrationType(['token'], ['displayName']),
    wechat: new IntegrationType(['appId', 'appSecret'], ['displayName', 'encodingAesKey', 'accessTokenUrl']),
    whatsapp: new IntegrationType([], ['deploymentId', 'baseUrl', 'username', 'password', 'displayName', 'hsmFallbackLanguage']),
    twitter: new IntegrationType(['consumerKey', 'consumerSecret', 'accessTokenKey', 'accessTokenSecret'], ['displayName', 'tier', 'envName']),
    mailgun: new IntegrationType(['apiKey', 'domain', 'incomingAddress'], ['displayName', 'hideUnsubscribeLink', 'fromAddress']),
    fcm: new IntegrationType(['serverKey', 'senderId']),
    apn: new IntegrationType(['certificate'], [{
        name: 'autoUpdateBadge',
        type: 'boolean'
    }, 'password']),
    apple: new IntegrationType(['businessId', 'apiSecret', 'mspId'], ['displayName'])
};

/**
 * @constructor
 * @name IntegrationsApi
 * @extends BaseApi
 */
export class IntegrationsApi extends BaseApi {
    constructor(...args) {
        super(...args);
        this.requireAppId = true;

        this.menu = new IntegrationMenuApi(...args);
        this.profile = new IntegrationProfileApi(...args);
        this.messageTemplates = new IntegrationMessageTemplatesApi(...args);
    }

    validateProps(props) {
        if (!props.type) {
            throw new Error('props missing required field type');
        }

        const integrationType = integrations[props.type];
        if (!integrationType) {
            throw new Error(`Unrecognized type: ${props.type}`);
        }

        integrationType.validate(props);
    }
}

Object.assign(IntegrationsApi.prototype, {
    /**
     * Create a new integration
     * @memberof IntegrationsApi.prototype
     * @method create
     * @param  {IntegrationProps} props
     * @return {APIResponse}
     */
    create: smoochMethod({
        params: ['props'],
        path: '/integrations',
        func: function create(url, props) {
            this.validateProps(props);
            return this.request('POST', url, props);
        }
    }),

    /**
     * Fetch the integrations currently configured
     * @memberof IntegrationsApi.prototype
     * @method list
     * @param  {(string|string[])=} types - Filter results to specific integration types
     * @param  {number} limit
     * @param  {number} offset
     * @return {APIResponse}
     */
    list: smoochMethod({
        params: ['types', 'limit', 'offset'],
        optional: ['types', 'limit', 'offset'],
        path: '/integrations',
        func: function list(url, types, limit, offset) {
            const query = {};

            if (limit) {
                if (typeof limit !== 'number') {
                    throw new Error('limit must be a number');
                }
                query.limit = limit;
            }

            if (offset) {
                if (typeof offset !== 'number') {
                    throw new Error('offset must be a number');
                }
                query.offset = offset;
            }

            if (typeof types === 'string') {
                query.types = types;
            } else if (types && types.constructor === Array) {
                query.types = types.filter((t) => typeof t === 'string').join(',') || undefined;
            }

            return this.request('GET', url, query);
        }
    }),

    /**
     * Retrieve an existing integration
     * @memberof IntegrationsApi.prototype
     * @method get
     * @param  {string} integrationId
     * @return {APIResponse}
     */
    get: smoochMethod({
        params: ['integrationId'],
        path: '/integrations/:integrationId',
        method: 'GET'
    }),

    /**
     * Update an existing integration
     * @memberof IntegrationsApi.prototype
     * @method update
     * @param  {IntegrationProps} props
     * @return {APIResponse}
     */
    update: smoochMethod({
        params: ['integrationId', 'props'],
        path: '/integrations/:integrationId',
        method: 'PUT'
    }),

    /**
     * Delete an existing integration
     * @memberof IntegrationsApi.prototype
     * @method delete
     * @param  {string} integrationId
     * @return {APIResponse}
     */
    delete: smoochMethod({
        params: ['integrationId'],
        path: '/integrations/:integrationId',
        method: 'DELETE'
    })
});
