import { BaseApi } from './base';
import smoochMethod from '../utils/smoochMethod';
import { getFormData } from '../utils/formData';

/**
 * @constructor
 * @name IntegrationProfilePhotoApi
 * @extends BaseApi
 */
export class IntegrationProfilePhotoApi extends BaseApi {
    validateSource(source) {
        if (!source) {
            throw new Error('Must provide source.');
        }
    }
}

Object.assign(IntegrationProfilePhotoApi.prototype, {
    /**
     * Upload a photo to be used for the integration's profile.
     * @memberof IntegrationProfilePhotoApi.prototype
     * @method upload
     * @param  {object} source
     * @return {APIResponse}
     */
    upload: smoochMethod({
        params: ['integrationId', 'source'],
        path: '/integrations/:integrationId/profile/photo',
        func: function upload(url, integrationId, source) {
            this.validateSource(source);
            return this.request('PUT', url, getFormData(source));
        }
    })
});
