/**
 * Real Google reviews, word for word. They were shown on the school's earlier
 * website (freewaydrivingschool.com.ng, archived 25 December 2023).
 * Never edit the wording. Add newer ones by copying them from the Google listing.
 */
export interface Review {
  name: string
  date: string
  text: string
}

export const reviews = {
  andre: {
    name: 'Iam Andre',
    date: 'May 2022',
    text: 'My time here was worth it, the drivers are friendly, patient and professionals. The secretary is another valuable asset to the company, always making sure you never miss your schedule and open to amendment to fit in any busy schedules.',
  },
  gbemisola: {
    name: 'Oyedeji Gbemisola',
    date: 'June 2022',
    text: 'I love the secretary, the lady is so good at what she does. The instructors are so amazing 💯 I finished a month of training today and I decided to drop this here. Glad my colleague introduced the school to me.',
  },
  ushie: {
    name: 'paycee Ushie',
    date: 'May 2022',
    text: 'Freeway Driving School, is the best place to help you perfect your driving skills and be good at it. Friendly environment, very good and well mannered instructors. I got the value for my money.',
  },
  esan: {
    name: 'Toluh Esan',
    date: 'May 2022',
    text: 'Amazing team! The teachers are so patient and professional. I got my driver’s license within promised time too. I definitely recommend. 😎',
  },
  chukie: {
    name: 'Uche Chukie',
    date: 'June 2022',
    text: 'Freeway driving school gave me the experience I don’t have with other driving school, the experience was quite amazing and the instructors are patient with their student and very professional when it comes to road use. I had a good mouth training with freeway driving school.',
  },
} satisfies Record<string, Review>

/** Part of a review. The build stops if the words do not match the original. */
export function extract(review: Review, words: string) {
  const start = review.text.indexOf(words)
  if (start < 0) throw new Error(`These words are not in the review by ${review.name}: ${words}`)
  const startsMidSentence = start > 0 && !/[.!?]\s$/.test(review.text.slice(0, start))
  return startsMidSentence ? `…${words}` : words
}
