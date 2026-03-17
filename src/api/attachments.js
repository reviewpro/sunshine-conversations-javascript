import { BaseApi } from './base';
import smoochMethod from '../utils/smoochMethod';
import { getFormData } from '../utils/formData';

/**
 * @constructor
 * @name AttachmentsApi
 * @extends BaseApi
 */
export class AttachmentsApi extends BaseApi {
}

Object.assign(AttachmentsApi.prototype, {
    /**
     * Create an attachment
     * @memberof AttachmentsApi.prototype
     * @method create
     * @param  {Object|string} queryParams
     * @param  {Readable} source
     * @return {APIResponse}
     */
    create: smoochMethod({
        params: ['props', 'source'],
        path: '/attachments',
        func: function create(url, queryParamsOrAccess, source) {
            // back compat, this is the access param
            if (typeof queryParamsOrAccess === 'string') {
                url += `?access=${queryParamsOrAccess}`;
            } else {
                const {access, for: attachmentFor, userId, appUserId} = queryParamsOrAccess;
                url += `?access=${access}`;

                if (attachmentFor) {
                    url += `&for=${attachmentFor}`;
                }

                if (userId) {
                    url += `&userId=${userId}`;
                }

                if (appUserId) {
                    url += `&appUserId=${appUserId}`;
                }
            }

            return this.request('POST', url, getFormData(source));
        }
    }),

    /**
     * Remove an attachment
     * @memberof AttachmentsApi.prototype
     * @method delete
     * @param  {string} mediaUrl
     * @return {APIResponse}
     */
    delete: smoochMethod({
        params: ['mediaUrl'],
        path: '/attachments/remove',
        func: function deleteAttachment(url, mediaUrl) {
            return this.request('POST', url, {
                mediaUrl
            });
        }
    })
});
