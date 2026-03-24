import { BaseApi } from './base';
import smoochMethod from '../utils/smoochMethod';

/**
 * @constructor
 * @name IntegrationMessageTemplatesApi
 * @extends BaseApi
 */
export class IntegrationMessageTemplatesApi extends BaseApi {
}

Object.assign(IntegrationMessageTemplatesApi.prototype, {
    /**
     * Create a WhatsApp Message Template for an integration
     * @memberof IntegrationMessageTemplatesApi.prototype
     * @method create
     * @return {APIResponse}
     */
    create: smoochMethod({
        params: ['integrationId', 'messageTemplate'],
        path: '/integrations/:integrationId/messageTemplates',
        func: function create(url, integrationId, messageTemplate) {
            return this.request('POST', url, messageTemplate);
        }
    }),

    /**
     * List WhatsApp Message Templates for an integration
     * @memberof IntegrationMessageTemplatesApi.prototype
     * @method list
     * @return {APIResponse}
     */
    list: smoochMethod({
        params: ['integrationId', 'query'],
        optional: ['query'],
        path: '/integrations/:integrationId/messageTemplates',
        func: function list(url, integrationId, query) {
            return this.request('GET', url, query);
        }
    }),

    /**
     * Delete a WhatsApp Message Template for an integration by name
     * @memberof IntegrationMessageTemplatesApi.prototype
     * @method delete
     * @return {APIResponse}
     */
    delete: smoochMethod({
        params: ['integrationId', 'messageTemplateName'],
        path: '/integrations/:integrationId/messageTemplates/:messageTemplateName',
        method: 'DELETE'
    })
});
