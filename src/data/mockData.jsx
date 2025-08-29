

const users = [
  {
    id: '1',
    username: 'john_doe',
    displayName: 'John Doe',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    isVerified: true
  },
  {
    id: '2',
    username: 'jane_smith',
    displayName: 'Jane Smith',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    isVerified: false
  },
  {
    id: '3',
    username: 'mike_wilson',
    displayName: 'Mike Wilson',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    isVerified: true
  },
  {
    id: '4',
    username: 'sarah_johnson',
    displayName: 'Sarah Johnson',
    avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    isVerified: false
  },
  {
    id: '5',
    username: 'alex_brown',
    displayName: 'Alex Brown',
    avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    isVerified: true
  }
];

const postImages = [
  'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&dpr=2',
  'https://images.pexels.com/photos/1640773/pexels-photo-1640773.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&dpr=2',
  'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&dpr=2',
  'https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&dpr=2',
  'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&dpr=2',
  'https://images.pexels.com/photos/842711/pexels-photo-842711.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&dpr=2',
  'https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&dpr=2',
  'https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&dpr=2',
  'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&dpr=2',
  'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&dpr=2'
];

const captions = [
  'Beautiful sunset from my evening walk 🌅',
  'Coffee and contemplation ☕️ #MondayMotivation',
  'Weekend vibes in full effect! 🎉',
  'Nature never ceases to amaze me 🌿',
  'Just finished an incredible workout! 💪',
  'Exploring new places, finding new perspectives 🗺️',
  'Good food, good friends, good times 🍕',
  'Sometimes you just need to pause and appreciate the moment 🙏',
  'Adventures are the best way to learn! 🎒',
  'Grateful for another beautiful day 🌺'
];

export const generatePosts = (count = 5, startIndex = 0) => {
  return Array.from({ length: count }, (_, i) => {
    const index = startIndex + i;
    const user = users[index % users.length];
    
    return {
      id: `post_${index}`,
      user,
      imageUrl: postImages[index % postImages.length],
      caption: captions[index % captions.length],
      likes: Math.floor(Math.random() * 1000) + 50,
      comments: Math.floor(Math.random() * 100) + 5,
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      isLiked: Math.random() > 0.5
    };
  });
};

export const stories = users.map(user => ({
  id: `story_${user.id}`,
  user,
  isViewed: Math.random() > 0.3
}));
