import { getFormData } from '../../../src/utils/formData';
import { createReadStream } from 'streamifier';

describe('formData utils', () => {
    describe('#getFormData', () => {
        it('should wrap a Stream in FormData', () => {
            const source = createReadStream('some data');
            const result = getFormData(source);
            result.should.be.instanceof(FormData);
        });

        it('should return FormData as-is when source is already FormData', () => {
            const formData = new FormData();
            formData.append('key', 'value');
            const result = getFormData(formData);
            result.should.equal(formData);
        });
    });
});
