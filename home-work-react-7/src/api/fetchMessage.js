const specials = [
  'Today\'s special: Pumpkin Latte — 20% off!',
  'Today\'s special: 2 Cappuccinos for the price of 1!',
  'Today\'s special: free Banana Cake with any Iced Latte!',
]

export const fetchMessage = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const shouldFail = Math.random() < 0.3

      if (shouldFail) {
        reject(new Error('Failed to fetch message'))
      } else {
        const index = Math.floor(Math.random() * specials.length)
        resolve(specials[index])
      }
    }, 1500)
  })
}
