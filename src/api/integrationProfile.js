import { BaseApi } from './base';
import { IntegrationProfilePhotoApi } from './integrationProfilePhoto';
import smoochMethod from '../utils/smoochMethod';

/**
 * @constructor
 * @name IntegrationProfileApi
 * @extends BaseApi
 */
export class IntegrationProfileApi extends BaseApi {
    constructor(...args) {
        super(...args);
        this.photo = new IntegrationProfilePhotoApi(...args);
    }

    validateProfile(profile) {
        if (!profile) {
            throw new Error('Must provide profile.');
        }
    }
}

Object.assign(IntegrationProfileApi.prototype, {
    /**
     * Get an integration's profile
     * @memberof IntegrationProfileApi.prototype
     * @method get
     * @param {string} integrationId
     * @return {APIResponse}
     */
    get: smoochMethod({
        params: ['integrationId'],
        path: '/integrations/:integrationId/profile',
        method: 'GET'
    }),

    /**
     * Update an integration's profile
     * @memberof IntegrationProfileApi.prototype
     * @method update
     * @param  {object} profile
     * @return {APIResponse}
     */
    update: smoochMethod({
        params: ['integrationId', 'profile'],
        path: '/integrations/:integrationId/profile',
        func: function update(url, integrationId, profile) {
            this.validateProfile(profile);
            return this.request('PUT', url, profile);
        }
    })
});
