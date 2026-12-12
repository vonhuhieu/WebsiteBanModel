import { CartItem } from '@/entities/CartItem';
import { CollectionPack } from '@/entities/CollectionPack';
import { Model3D } from '@/entities/Model3D';
import { Scene3D } from '@/entities/Scene3D';

export const Model3DMapper = {
  formatVnd(amount: number): string {
    return `${amount.toLocaleString('vi-VN')} đ`;
  },

  formatVndUpper(amount: number): string {
    return `${amount.toLocaleString('vi-VN')} VNĐ`;
  },

  toCartItem(model: Model3D): CartItem {
    return {
      id: model.id,
      type: 'model',
      title: model.title,
      subtitle: `${model.categoryName} • ${model.platform}`,
      thumbnail: model.thumbnail,
      priceVnd: model.priceVnd,
      slug: `/3dmodels/${model.slug}`,
    };
  },

  packToCartItem(pack: CollectionPack): CartItem {
    return {
      id: pack.id,
      type: 'pack',
      title: pack.title,
      subtitle: `Collection Pack • ${pack.modelsCount} Models (${pack.sizeGb} GB)`,
      thumbnail: pack.coverImage,
      priceVnd: pack.priceVnd,
      slug: `/packs`,
    };
  },

  sceneToCartItem(scene: Scene3D): CartItem {
    return {
      id: scene.id,
      type: 'scene',
      title: scene.title,
      subtitle: `Full Scene • ${scene.renderEngine} (${scene.sizeGb} GB)`,
      thumbnail: scene.thumbnail,
      priceVnd: scene.priceVnd,
      slug: `/scenes`,
    };
  },

  toProductJsonLd(model: Model3D, baseUrl = 'https://3dsvault.vercel.app') {
    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: model.title,
      sku: model.code,
      image: model.gallery.map((img) => `${baseUrl}${img}`),
      description: model.description,
      brand: {
        '@type': 'Brand',
        name: model.author,
      },
      category: `${model.categoryName} > ${model.subcategoryName}`,
      offers: {
        '@type': 'Offer',
        url: `${baseUrl}/3dmodels/${model.slug}`,
        priceCurrency: 'VND',
        price: model.priceVnd,
        availability: 'https://schema.org/InStock',
      },
    };
  },

  toBreadcrumbJsonLd(model: Model3D, baseUrl = 'https://3dsvault.vercel.app') {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: '3D Models', item: `${baseUrl}/3dmodels` },
        {
          '@type': 'ListItem',
          position: 3,
          name: model.categoryName,
          item: `${baseUrl}/3dmodels?category=${model.categoryId}`,
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: model.title,
          item: `${baseUrl}/3dmodels/${model.slug}`,
        },
      ],
    };
  },
};
