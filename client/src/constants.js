export const STATUSES = ['Applied', 'Interviewing', 'Offer', 'Rejected', 'Wishlist'];
export const EMPTY_APPLICATION = { company: '', role: '', location: '', status: 'Applied', appliedDate: new Date().toISOString().slice(0, 10), jobUrl: '', salary: '', contact: '', customFields: {} };
