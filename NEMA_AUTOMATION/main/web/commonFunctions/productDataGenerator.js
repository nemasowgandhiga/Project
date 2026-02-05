const { faker } = require('@faker-js/faker');

class ProductDataGenerator {
  constructor() {
    this.categories = ['Featured', 'Arc Welding', 'Batteries', 'Communications and Signaling', 'Lighting', 'Motors and Generators', 'Safety', 'Wire and Cable'];
    this.tags = ['Comms & Signaling', 'Featured'];
  }

  generateStandardProduct() {
    const year = new Date().getFullYear();
    const documentId = `NEMA ${faker.string.alphanumeric(3).toUpperCase()}-${faker.number.int({ min: 100, max: 999 })}-${year}`;
    
    return {
      type: 'Standard',
      documentId: documentId,
      productShortTitle: documentId,
      productTitle: `${faker.commerce.productName()} Standard for ${faker.commerce.department()} ${year}`,
      shortDescription: faker.commerce.productDescription(),
      longDescription: `${faker.lorem.paragraphs(2)} This standard provides comprehensive guidelines for ${faker.commerce.department().toLowerCase()} applications in the industry.`,
      category: faker.helpers.arrayElement(this.categories),
      tag: faker.helpers.arrayElement(this.tags),
      owner: `${faker.company.name()}`,
      publicationDate: faker.date.recent({ days: 30 }).toISOString().split('T')[0], // YYYY-MM-DD format
      numberOfPages: faker.number.int({ min: 20, max: 200 }).toString(),
      fileSize: `${faker.number.float({ min: 0.5, max: 10, fractionDigits: 1 })} MB`,
      pricing: {
        pdfMember: faker.number.int({ min: 50, max: 200 }).toString(),
        pdfNonMember: faker.number.int({ min: 100, max: 300 }).toString(),
        printedMember: faker.number.int({ min: 70, max: 250 }).toString(),
        printedNonMember: faker.number.int({ min: 120, max: 350 }).toString()
      }
    };
  }

  generateStandardProductWithCustomData(overrides = {}) {
    const baseProduct = this.generateStandardProduct();
    return { ...baseProduct, ...overrides };
  }

  generateSupplementalProduct(type, parentStandardTitle) {
    const year = new Date().getFullYear();
    let suffix = '';
    let typeName = '';
    
    switch(type.toLowerCase()) {
      case 'redline':
        suffix = 'RL';
        typeName = 'Redline';
        break;
      case 'amendment':
        suffix = 'AMD1';
        typeName = 'Amendment 1';
        break;
      case 'white paper':
        suffix = 'WP';
        typeName = 'White Paper';
        break;
      default:
        suffix = 'SUP';
        typeName = 'Supplement';
    }
    
    const documentId = `${parentStandardTitle}-${suffix}`;
    
    return {
      type: type,
      documentId: documentId,
      productShortTitle: documentId,
      productTitle: `${parentStandardTitle} ${typeName} ${year}`,
      shortDescription: faker.commerce.productDescription(),
      longDescription: `${faker.lorem.paragraphs(1)} This ${typeName.toLowerCase()} document provides additional information and updates to the parent standard.`,
      owner: `${faker.company.name()}`,
      publicationDate: faker.date.recent({ days: 30 }).toISOString().split('T')[0], // YYYY-MM-DD format
      numberOfPages: faker.number.int({ min: 5, max: 50 }).toString(),
      fileSize: `${faker.number.float({ min: 0.2, max: 3, fractionDigits: 1 })} MB`,
      pricing: {
        pdfMember: faker.number.int({ min: 20, max: 80 }).toString(),
        pdfNonMember: faker.number.int({ min: 40, max: 120 }).toString(),
        printedMember: faker.number.int({ min: 30, max: 100 }).toString(),
        printedNonMember: faker.number.int({ min: 50, max: 150 }).toString()
      }
    };
  }

  generateDraftProduct() {
    const product = this.generateStandardProduct();
    product.documentId = `DRAFT-${product.documentId}`;
    product.productShortTitle = product.documentId;
    product.productTitle = `Draft ${product.productTitle}`;
    return product;
  }
}

module.exports = { ProductDataGenerator };
