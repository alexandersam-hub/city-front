import React from 'react';

function DisplayBase64Image({ base64Image }) {
    return (
        <div>
            {base64Image && (
                <img src={base64Image} alt="Base64 Image" />
            )}
        </div>
    );
}

export default DisplayBase64Image;