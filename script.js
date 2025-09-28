/**
 * Modern Webflow Lightbox Script v1.1.0
 * Handles YouTube and Vimeo video lightbox functionality with modern JavaScript
 * 
 * @author Studio Starum
 * @version 1.1.0
 * @license MIT
 * 
 * Usage:
 * <script src="https://cdn.jsdelivr.net/gh/studiostarum/webflow-lightbox/script.js"></script>
 */
(function(global) {
  'use strict';

  /**
   * Extracts video ID from YouTube or Vimeo URL
   * @param {string} url - The video URL
   * @returns {object|null} - Object with video ID, platform, and embed URL or null if not found
   */
  function extractVideoInfo(url) {
    if (!url) return null;
    
    // YouTube patterns
    const youtubePatterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /[^=]+$/
    ];
    
    // Vimeo patterns
    const vimeoPatterns = [
      /(?:vimeo\.com\/)([0-9]+)/,
      /(?:player\.vimeo\.com\/video\/)([0-9]+)/
    ];
    
    // Check for YouTube
    for (const pattern of youtubePatterns) {
      const match = url.match(pattern);
      if (match) {
        const videoId = match[1] || match[0];
        return {
          id: videoId,
          platform: 'youtube',
          embedUrl: `https://www.youtube.com/embed/${videoId}`
        };
      }
    }
    
    // Check for Vimeo
    for (const pattern of vimeoPatterns) {
      const match = url.match(pattern);
      if (match) {
        const videoId = match[1];
        return {
          id: videoId,
          platform: 'vimeo',
          embedUrl: `https://player.vimeo.com/video/${videoId}`
        };
      }
    }
    
    return null;
  }

  /**
   * Safely encodes a string for URL usage
   * @param {string} str - String to encode
   * @returns {string} - Encoded string
   */
  function safeEncode(str) {
    return str ? encodeURIComponent(str) : '';
  }

  /**
   * Processes a single lightbox element
   * @param {Element} element - The DOM element to process
   */
  function processLightboxElement(element) {
    try {
      const dataSrc = element.getAttribute('data-src');
      const dataImg = element.getAttribute('data-img');
      
      if (!dataSrc) {
        console.warn('Lightbox element missing data-src attribute:', element);
        return;
      }

      const videoInfo = extractVideoInfo(dataSrc);
      if (!videoInfo) {
        console.warn('Invalid video URL (YouTube or Vimeo):', dataSrc);
        return;
      }

      const encodedSrc = safeEncode(dataSrc);
      const encodedImg = safeEncode(dataImg);

      // Replace placeholders in the HTML content
      const originalHtml = element.innerHTML;
      const updatedHtml = originalHtml
        .replace(/{VIDEO_ID}/g, videoInfo.id)
        .replace(/{YOUTUBE}/g, videoInfo.id) // Backward compatibility
        .replace(/{VIMEO}/g, videoInfo.id)
        .replace(/{PLATFORM}/g, videoInfo.platform)
        .replace(/{EMBED_URL}/g, videoInfo.embedUrl)
        .replace(/{SRC}/g, encodedSrc)
        .replace(/{IMG}/g, encodedImg);

      element.innerHTML = updatedHtml;
    } catch (error) {
      console.error('Error processing lightbox element:', error, element);
    }
  }

  /**
   * Initializes the lightbox functionality
   */
  function initializeLightbox() {
    try {
      // Find all lightbox elements with required attributes
      const lightboxElements = document.querySelectorAll('.w-json[data-src][data-img]');
      
      if (lightboxElements.length === 0) {
        console.info('No lightbox elements found');
        return;
      }

      // Process each element
      lightboxElements.forEach(processLightboxElement);

      // Initialize Webflow lightbox if available
      if (typeof window.Webflow !== 'undefined' && window.Webflow.lightbox) {
        window.Webflow.lightbox();
      } else if (typeof $ !== 'undefined' && $.fn.webflowLightBox) {
        // Fallback to jQuery if available
        $('.w-lightbox').webflowLightBox();
      } else {
        console.warn('Webflow lightbox not available');
      }
    } catch (error) {
      console.error('Error initializing lightbox:', error);
    }
  }

  /**
   * Main initialization function
   */
  function init() {
    // Ensure Webflow is available
    if (typeof window.Webflow === 'undefined') {
      window.Webflow = window.Webflow || [];
    }

    // Push our initialization function to Webflow
    window.Webflow.push(initializeLightbox);
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose for global access if needed
  global.WebflowLightbox = {
    init: initializeLightbox,
    version: '1.1.0'
  };
})(typeof window !== 'undefined' ? window : this);
