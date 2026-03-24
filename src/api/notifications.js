import { BaseApi } from './base';
import smoochMethod from '../utils/smoochMethod';

/**
 * @constructor
 * @name NotificationsApi
 * @extends BaseApi
 */
export class NotificationsApi extends BaseApi {
    constructor(...args) {
        super(...args);
        this.requireAppId = true;
    }
}

Object.assign(NotificationsApi.prototype, {
    /**
     * Send a notification
     * @memberof NotificationsApi.prototype
     * @method postNotification
     * @param  {Notification} notification
     * @return {APIResponse}
     */
    postNotification: smoochMethod({
        params: ['notification'],
        path: '/notifications',
        method: 'POST'
    })
});
