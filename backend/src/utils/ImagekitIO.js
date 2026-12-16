
import ImageKit from 'imagekit';
import dotenv from 'dotenv';

dotenv.config();

const {
    IMAGEKIT_PUBLICKEY,
    IMAGEKIT_PRIVATEKEY,
    IMAGEKIT_URLENDPOINT
} = process.env;

let imagekit;

if (IMAGEKIT_PUBLICKEY && IMAGEKIT_PRIVATEKEY && IMAGEKIT_URLENDPOINT) {
    imagekit = new ImageKit({
        publicKey: IMAGEKIT_PUBLICKEY,
        privateKey: IMAGEKIT_PRIVATEKEY,
        urlEndpoint: IMAGEKIT_URLENDPOINT
    });
} else {
    imagekit = {
        upload: async ({ file, fileName }) => {
            if (!file) {
                throw new Error(
                    'ImageKit is not configured and no image file/URL was provided.'
                );
            }
            return {
                url: file,
                fileId: `local_${Date.now()}_${fileName || 'image'}`
            };
        }
    };

    console.warn('ImageKit disabled: using direct image URL/data URI fallback.');
}

export default imagekit;
