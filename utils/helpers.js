export default {
  isEmpty(value) {
    if (Array.isArray(value)) {
      return value.length === 0
    }
    if (value && typeof value === 'object') {
      return Object.keys(value).length === 0
    }
    return !value
  },

  nullToVoid(value) {
    return value === null || value === undefined ? '' : value
  }
}
