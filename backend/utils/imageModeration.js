const axios = require('axios');

// Image moderation configuration
const MODERATION_ENABLED = process.env.ENABLE_IMAGE_MODERATION === 'true';
const MODERATION_API_KEY = process.env.MODERATION_API_KEY;

/**
 * Check if image contains inappropriate content
 * Uses Sightengine API (free tier: 2000 images/month)
 * Alternative: Google Cloud Vision, AWS Rekognition
 */
const moderateImage = async (imageBase64) => {
  if (!MODERATION_ENABLED) {
    console.log('⚠️  Image moderation disabled. Set ENABLE_IMAGE_MODERATION=true to enable.');
    return { safe: true, reason: 'Moderation disabled' };
  }

  if (!MODERATION_API_KEY) {
    console.log('⚠️  No moderation API key configured.');
    return { safe: true, reason: 'No API key' };
  }

  try {
    // Remove data:image/jpeg;base64, prefix if present
    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');
    
    // For demo purposes, we'll do basic checks
    // In production, integrate with a real moderation API
    
    // Basic validation
    const imageSizeKB = (base64Data.length * 3) / 4 / 1024;
    
    if (imageSizeKB > 5120) { // 5MB
      return {
        safe: false,
        reason: 'Image too large (max 5MB)',
        details: { size: `${imageSizeKB.toFixed(2)}KB` }
      };
    }

    // TODO: Integrate with real moderation API
    // Example with Sightengine:
    /*
    const response = await axios.post('https://api.sightengine.com/1.0/check.json', {
      media: imageBase64,
      models: 'nudity,violence,gore,offensive',
      api_user: process.env.SIGHTENGINE_USER,
      api_secret: process.env.SIGHTENGINE_SECRET,
    });
    
    if (response.data.nudity.safe < 0.5 || response.data.violence.prob > 0.5) {
      return { safe: false, reason: 'Inappropriate content detected' };
    }
    */

    return { safe: true, reason: 'Image passed validation' };
    
  } catch (error) {
    console.error('Error moderating image:', error.message);
    // Fail open - allow image if moderation service fails
    return { safe: true, reason: 'Moderation service unavailable' };
  }
};

/**
 * Validate image on client side
 */
const validateImageClientSide = (file) => {
  const errors = [];
  
  // Check file type
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    errors.push('Only JPEG, PNG, GIF, and WebP images are allowed');
  }
  
  // Check file size (5MB)
  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    errors.push('Image must be less than 5MB');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
};

/**
 * Moderate multiple images
 */
const moderateImages = async (imagesBase64Array) => {
  const results = [];
  
  for (let i = 0; i < imagesBase64Array.length; i++) {
    const result = await moderateImage(imagesBase64Array[i]);
    results.push({
      index: i,
      ...result
    });
    
    // If any image is unsafe, return immediately
    if (!result.safe) {
      return {
        allSafe: false,
        unsafeImage: i,
        reason: result.reason,
        results
      };
    }
  }
  
  return {
    allSafe: true,
    results
  };
};

/**
 * Add report flag to issue
 */
const reportImage = async (issueId, imageIndex, reason, reportedBy) => {
  // This would be implemented with a separate reports collection
  // For now, just log it
  console.log(`🚩 Image reported:`, {
    issueId,
    imageIndex,
    reason,
    reportedBy,
    timestamp: new Date()
  });
  
  return {
    success: true,
    message: 'Image reported for review'
  };
};

module.exports = {
  moderateImage,
  moderateImages,
  validateImageClientSide,
  reportImage,
};
