import { BaseApi } from './base';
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
 * Deployments API properties
 * @typedef DeploymentProps
 */
function DeploymentHosting(required, optional = []) {
    this.required = required.map(transformProps);
    this.optional = optional.map(transformProps);
}

DeploymentHosting.prototype.validate = function(props) {
    const missing = this.required.filter((field) => !props[field.name]);

    if (missing.length > 0) {
        const keys = missing.map((val) => val.name);
        throw new Error(`deployment has missing required keys: ${keys.join(', ')}`);
    }

    const both = [...this.required, ...this.optional];
    const invalid = [];

    both.forEach(function(val) {
        if (props[val.name] !== undefined && typeof props[val.name] !== val.type) {
            invalid.push(val);
        }
    });

    if (invalid.length > 0) {
        throw new Error(`deployment has invalid types: ${JSON.stringify(invalid)}`);
    }
};

const deployments = {
    smooch: new DeploymentHosting([], ['callbackUrl']),
    self: new DeploymentHosting(['baseUrl', 'username', 'password'], ['callbackUrl'])
};

/**
 * @constructor
 * @name DeploymentsApi
 * @extends BaseApi
 */
export class DeploymentsApi extends BaseApi {
    constructor(...args) {
        super(...args);
        this.requireAppId = false;
    }

    validateProps(props) {
        if (!props.hosting) {
            throw new Error('props missing required field hosting');
        }

        const deploymentHosting = deployments[props.hosting];
        if (!deploymentHosting) {
            throw new Error(`Unrecognized type: ${props.hosting}`);
        }

        deploymentHosting.validate(props);
    }

    validateActivateProps({verifiedNameCertificate, phoneNumber, method}) {
        if (!verifiedNameCertificate) {
            throw new Error('Must provide a verifiedNameCertificate to activate your deployment.');
        }

        if (!phoneNumber) {
            throw new Error('Must provide a phoneNumber to activate your deployment.');
        }

        if (!method) {
            throw new Error('Must provide a method to activate your deployment.');
        }

        if (method !== 'voice' && method !== 'sms') {
            throw new Error('method must be either voice or sms.');
        }
    }

    validateConfirmCodeProps({code}) {
        if (!code) {
            throw new Error('Must provide a code to confirm your phone number.');
        }
    }
}

Object.assign(DeploymentsApi.prototype, {
    /**
     * Create a new deployment
     * @memberof DeploymentsApi.prototype
     * @method create
     * @param  {DeploymentProps} props
     * @return {APIResponse}
     */
    create: smoochMethod({
        params: ['props'],
        path: '/whatsapp/deployments',
        func: function create(url, props) {
            this.validateProps(props);
            return this.request('POST', url, props);
        }
    }),

    /**
     * Fetch the deployments currently configured
     * @memberof DeploymentsApi.prototype
     * @method list
     * @return {APIResponse}
     */
    list: smoochMethod({
        params: [],
        path: '/whatsapp/deployments',
        method: 'GET'
    }),

    /**
     * Retrieve an existing deployment
     * @memberof DeploymentsApi.prototype
     * @method get
     * @param  {string} deploymentId
     * @return {APIResponse}
     */
    get: smoochMethod({
        params: ['deploymentId'],
        path: '/whatsapp/deployments/:deploymentId',
        method: 'GET'
    }),

    /**
     * Activate the phone number
     * @memberof DeploymentsApi.prototype
     * @method activate
     * @param  {string} deploymentId
     * @param  {string} verifiedNameCertificate
     * @param  {string} phoneNumber
     * @param  {string} method
     * @return {APIResponse}
     */
    activate: smoochMethod({
        params: ['deploymentId', 'verifiedNameCertificate', 'phoneNumber', 'method'],
        path: '/whatsapp/deployments/:deploymentId/activate',
        func: function activate(url, deploymentId, verifiedNameCertificate, phoneNumber, method) {
            this.validateActivateProps({verifiedNameCertificate, phoneNumber, method});
            return this.request('POST', url, {verifiedNameCertificate, phoneNumber, method});
        }
    }),

    /**
     * Confirm the phone number
     * @memberof DeploymentsApi.prototype
     * @method confirmCode
     * @param  {string} deploymentId
     * @param  {string} code
     * @return {APIResponse}
     */
    confirmCode: smoochMethod({
        params: ['deploymentId', 'code'],
        path: '/whatsapp/deployments/:deploymentId/code/confirm',
        func: function confirmCode(url, deploymentId, code) {
            this.validateConfirmCodeProps({code});
            return this.request('POST', url, {code});
        }
    }),

    /**
     * Delete an existing deployment
     * @memberof DeploymentsApi.prototype
     * @method delete
     * @param  {string} deploymentId
     * @return {APIResponse}
     */
    delete: smoochMethod({
        params: ['deploymentId'],
        path: '/whatsapp/deployments/:deploymentId',
        method: 'DELETE'
    })
});
