/**
 * Helpers for splitting and filtering dairy customers by milk type (cow / buffalo).
 */

export const getCustomerMilkType = (customer) =>
  customer?.milkType || customer?.category || 'cow';

export const splitCustomersByMilkType = (customers = []) => {
  const buffalo = [];
  const cow = [];
  for (const customer of customers) {
    if (getCustomerMilkType(customer) === 'buffalo') {
      buffalo.push(customer);
    } else {
      cow.push(customer);
    }
  }
  return { buffalo, cow };
};

export const filterCustomersBySearch = (customers = [], searchTerm = '') => {
  const term = searchTerm.toLowerCase().trim();
  if (!term) return customers;
  return customers.filter(
    (c) =>
      String(c.serialNo).includes(term) ||
      (c.nameMarathi && c.nameMarathi.toLowerCase().includes(term)) ||
      (c.nameEnglish && c.nameEnglish.toLowerCase().includes(term)) ||
      (c.phone && c.phone.includes(term))
  );
};
