export const designPreview = import.meta.env?.MODE === 'design-preview'
export const showPlaceholders = import.meta.env?.DEV || designPreview
