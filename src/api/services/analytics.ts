import { BetaAnalyticsDataClient } from '@google-analytics/data';

const analyticsDataClient = new BetaAnalyticsDataClient();
const propertyId = process.env.GA4_PROPERTY_ID || '';

interface EventData {
  [key: string]: string | number | boolean;
}

export async function trackEvent(eventName: string, eventData: EventData) {
  if (!propertyId) {
    console.warn('GA4_PROPERTY_ID not configured, skipping event tracking');
    return;
  }

  try {
    // Using Google Analytics Data API (Measurement Protocol)
    // In production, you'd typically use the Measurement Protocol endpoint
    // This is a placeholder that shows the structure

    console.log(`Event tracked: ${eventName}`, eventData);

    // For frontend events, use Google Analytics 4 gtag
    // For backend, you would use:
    // https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID
    // or the Measurement Protocol API
  } catch (error) {
    console.error('Error tracking event:', error);
  }
}

export async function getAnalyticsReport(startDate: string, endDate: string) {
  if (!propertyId) {
    console.warn('GA4_PROPERTY_ID not configured');
    return null;
  }

  try {
    const response = await analyticsDataClient.runReport({
      property: `properties/${propertyId}`,
      dateRanges: [
        {
          startDate,
          endDate,
        },
      ],
      metrics: [
        {
          name: 'activeUsers',
        },
        {
          name: 'conversions',
        },
      ],
      dimensions: [
        {
          name: 'date',
        },
      ],
    });

    return response;
  } catch (error) {
    console.error('Error fetching analytics report:', error);
    return null;
  }
}

export const analyticsEvents = {
  // Page events
  PAGE_VIEW: 'page_view',
  PAGE_SCROLL: 'page_scroll',

  // Form events
  FORM_START: 'form_start',
  FORM_ERROR: 'form_error',
  FORM_SUBMIT: 'form_submit',

  // Checkout events
  CHECKOUT_START: 'checkout_start',
  CHECKOUT_COMPLETE: 'checkout_complete',
  CHECKOUT_ERROR: 'checkout_error',

  // Video events
  VIDEO_PLAY: 'video_play',
  VIDEO_COMPLETE: 'video_complete',

  // Conversion events
  CONVERSION: 'conversion',
  ADD_TO_CART: 'add_to_cart',

  // Custom events
  PAYMENT_SUCCESS: 'payment_success',
  PAYMENT_FAILED: 'payment_failed',
};
