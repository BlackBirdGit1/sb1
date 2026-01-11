declare global {
  interface Window {
    gtag?: (
      command: 'config' | 'event' | 'js' | 'set',
      targetId: string | Date,
      config?: Record<string, unknown>
    ) => void;
    dataLayer?: unknown[];
  }
}

export const GA_MEASUREMENT_ID = 'G-3Z9Y25XV30';

export const pageview = (url: string, title?: string) => {
  if (typeof window.gtag !== 'undefined') {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: url,
      page_title: title || document.title,
    });
  }
};

export const event = (
  action: string,
  params?: Record<string, unknown>
) => {
  if (typeof window.gtag !== 'undefined') {
    window.gtag('event', action, params);
  }
};

export const trackFormSubmission = (formName: string) => {
  event('form_submission', {
    form_name: formName,
  });
};

export const trackButtonClick = (buttonName: string, location?: string) => {
  event('button_click', {
    button_name: buttonName,
    location: location || window.location.pathname,
  });
};

export const trackEstimateRequest = () => {
  event('generate_lead', {
    currency: 'USD',
    value: 0,
  });
};

export const trackBlogView = (postTitle: string, postSlug: string) => {
  event('view_item', {
    content_type: 'blog_post',
    item_id: postSlug,
    item_name: postTitle,
  });
};
