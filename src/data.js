// Each entry is [title, LeetCode slug, difficulty]. Links point to the original platforms.
export const stages = [
  { id: 'foundations', name: 'Foundations', subtitle: 'Build your base', description: 'Get comfortable with the building blocks and essential patterns.', color: 'purple', icon: '✳', topics: ['Complexity & Math', 'Arrays', 'Strings', 'Hashing', 'Recursion', 'Sorting'] },
  { id: 'intermediate', name: 'Core patterns', subtitle: 'Find your rhythm', description: 'Learn the techniques that unlock a whole family of problems.', color: 'peach', icon: '⌁', topics: ['Binary Search', 'Two Pointers', 'Sliding Window', 'Linked Lists', 'Stacks & Queues', 'Intervals', 'Matrices', 'Bit Manipulation'] },
  { id: 'advanced', name: 'Going further', subtitle: 'Level up', description: 'Put it all together with powerful data structures and algorithms.', color: 'green', icon: '◈', topics: ['Trees', 'Binary Search Trees', 'Heaps', 'Backtracking', 'Tries', 'Graphs', 'Disjoint Sets', 'Range Queries', 'Greedy', 'Dynamic Programming'] }
];

const catalog = {
  'Complexity & Math': [
    ['Palindrome Number', 'palindrome-number', 'Easy'], ['Power of Two', 'power-of-two', 'Easy'], ['Count Primes', 'count-primes', 'Medium'], ['Pow(x, n)', 'powx-n', 'Medium'], ['Sqrt(x)', 'sqrtx', 'Easy'], ['Greatest Common Divisor of Strings', 'greatest-common-divisor-of-strings', 'Easy']
  ],
  'Arrays': [
    ['Max Consecutive Ones', 'max-consecutive-ones', 'Easy'], ['Find Pivot Index', 'find-pivot-index', 'Easy'], ['Remove Duplicates from Sorted Array', 'remove-duplicates-from-sorted-array', 'Easy'], ['Move Zeroes', 'move-zeroes', 'Easy'], ['Best Time to Buy and Sell Stock', 'best-time-to-buy-and-sell-stock', 'Easy'], ['Maximum Subarray', 'maximum-subarray', 'Medium'], ['Sort Colors', 'sort-colors', 'Medium'], ['Next Permutation', 'next-permutation', 'Medium'], ['Product of Array Except Self', 'product-of-array-except-self', 'Medium'], ['Majority Element', 'majority-element', 'Easy'], ['Merge Intervals', 'merge-intervals', 'Medium'], ['First Missing Positive', 'first-missing-positive', 'Hard'], ['Trapping Rain Water', 'trapping-rain-water', 'Hard']
  ],
  'Strings': [
    ['Valid Palindrome', 'valid-palindrome', 'Easy'], ['Longest Common Prefix', 'longest-common-prefix', 'Easy'], ['Reverse Words in a String', 'reverse-words-in-a-string', 'Medium'], ['String to Integer (atoi)', 'string-to-integer-atoi', 'Medium'], ['Longest Palindromic Substring', 'longest-palindromic-substring', 'Medium'], ['Implement strStr()', 'find-the-index-of-the-first-occurrence-in-a-string', 'Easy'], ['Roman to Integer', 'roman-to-integer', 'Easy']
  ],
  'Hashing': [
    ['Two Sum', 'two-sum', 'Easy'], ['Contains Duplicate', 'contains-duplicate', 'Easy'], ['Valid Anagram', 'valid-anagram', 'Easy'], ['Group Anagrams', 'group-anagrams', 'Medium'], ['Top K Frequent Elements', 'top-k-frequent-elements', 'Medium'], ['Longest Consecutive Sequence', 'longest-consecutive-sequence', 'Medium'], ['Subarray Sum Equals K', 'subarray-sum-equals-k', 'Medium']
  ],
  'Recursion': [
    ['Fibonacci Number', 'fibonacci-number', 'Easy'], ['Reverse String', 'reverse-string', 'Easy'], ['Climbing Stairs', 'climbing-stairs', 'Easy'], ['Generate Parentheses', 'generate-parentheses', 'Medium']
  ],
  'Sorting': [
    ['Sort an Array', 'sort-an-array', 'Medium'], ['Merge Sorted Array', 'merge-sorted-array', 'Easy'], ['Largest Number', 'largest-number', 'Medium'], ['Count of Smaller Numbers After Self', 'count-of-smaller-numbers-after-self', 'Hard']
  ],
  'Binary Search': [
    ['Binary Search', 'binary-search', 'Easy'], ['Search Insert Position', 'search-insert-position', 'Easy'], ['Find First and Last Position of Element in Sorted Array', 'find-first-and-last-position-of-element-in-sorted-array', 'Medium'], ['Search in Rotated Sorted Array', 'search-in-rotated-sorted-array', 'Medium'], ['Find Minimum in Rotated Sorted Array', 'find-minimum-in-rotated-sorted-array', 'Medium'], ['Koko Eating Bananas', 'koko-eating-bananas', 'Medium'], ['Median of Two Sorted Arrays', 'median-of-two-sorted-arrays', 'Hard']
  ],
  'Two Pointers': [
    ['Two Sum II - Input Array Is Sorted', 'two-sum-ii-input-array-is-sorted', 'Medium'], ['3Sum', '3sum', 'Medium'], ['Container With Most Water', 'container-with-most-water', 'Medium'], ['Remove Duplicates from Sorted Array II', 'remove-duplicates-from-sorted-array-ii', 'Medium'], ['Squares of a Sorted Array', 'squares-of-a-sorted-array', 'Easy']
  ],
  'Sliding Window': [
    ['Maximum Average Subarray I', 'maximum-average-subarray-i', 'Easy'], ['Longest Substring Without Repeating Characters', 'longest-substring-without-repeating-characters', 'Medium'], ['Longest Repeating Character Replacement', 'longest-repeating-character-replacement', 'Medium'], ['Permutation in String', 'permutation-in-string', 'Medium'], ['Minimum Window Substring', 'minimum-window-substring', 'Hard'], ['Sliding Window Maximum', 'sliding-window-maximum', 'Hard']
  ],
  'Linked Lists': [
    ['Reverse Linked List', 'reverse-linked-list', 'Easy'], ['Merge Two Sorted Lists', 'merge-two-sorted-lists', 'Easy'], ['Linked List Cycle', 'linked-list-cycle', 'Easy'], ['Middle of the Linked List', 'middle-of-the-linked-list', 'Easy'], ['Remove Nth Node From End of List', 'remove-nth-node-from-end-of-list', 'Medium'], ['Add Two Numbers', 'add-two-numbers', 'Medium'], ['Copy List with Random Pointer', 'copy-list-with-random-pointer', 'Medium'], ['Reverse Nodes in k-Group', 'reverse-nodes-in-k-group', 'Hard']
  ],
  'Stacks & Queues': [
    ['Valid Parentheses', 'valid-parentheses', 'Easy'], ['Implement Queue using Stacks', 'implement-queue-using-stacks', 'Easy'], ['Min Stack', 'min-stack', 'Medium'], ['Daily Temperatures', 'daily-temperatures', 'Medium'], ['Evaluate Reverse Polish Notation', 'evaluate-reverse-polish-notation', 'Medium'], ['Largest Rectangle in Histogram', 'largest-rectangle-in-histogram', 'Hard']
  ],
  'Intervals': [
    ['Insert Interval', 'insert-interval', 'Medium'], ['Non-overlapping Intervals', 'non-overlapping-intervals', 'Medium'], ['Interval List Intersections', 'interval-list-intersections', 'Medium'], ['Minimum Number of Arrows to Burst Balloons', 'minimum-number-of-arrows-to-burst-balloons', 'Medium']
  ],
  'Matrices': [
    ['Set Matrix Zeroes', 'set-matrix-zeroes', 'Medium'], ['Spiral Matrix', 'spiral-matrix', 'Medium'], ['Rotate Image', 'rotate-image', 'Medium'], ['Search a 2D Matrix', 'search-a-2d-matrix', 'Medium'], ['Word Search', 'word-search', 'Medium']
  ],
  'Bit Manipulation': [
    ['Single Number', 'single-number', 'Easy'], ['Number of 1 Bits', 'number-of-1-bits', 'Easy'], ['Counting Bits', 'counting-bits', 'Easy'], ['Missing Number', 'missing-number', 'Easy'], ['Sum of Two Integers', 'sum-of-two-integers', 'Medium'], ['Reverse Bits', 'reverse-bits', 'Easy']
  ],
  'Trees': [
    ['Binary Tree Inorder Traversal', 'binary-tree-inorder-traversal', 'Easy'], ['Maximum Depth of Binary Tree', 'maximum-depth-of-binary-tree', 'Easy'], ['Invert Binary Tree', 'invert-binary-tree', 'Easy'], ['Diameter of Binary Tree', 'diameter-of-binary-tree', 'Easy'], ['Balanced Binary Tree', 'balanced-binary-tree', 'Easy'], ['Binary Tree Level Order Traversal', 'binary-tree-level-order-traversal', 'Medium'], ['Binary Tree Right Side View', 'binary-tree-right-side-view', 'Medium'], ['Lowest Common Ancestor of a Binary Tree', 'lowest-common-ancestor-of-a-binary-tree', 'Medium'], ['Binary Tree Maximum Path Sum', 'binary-tree-maximum-path-sum', 'Hard'], ['Serialize and Deserialize Binary Tree', 'serialize-and-deserialize-binary-tree', 'Hard']
  ],
  'Binary Search Trees': [
    ['Search in a Binary Search Tree', 'search-in-a-binary-search-tree', 'Easy'], ['Validate Binary Search Tree', 'validate-binary-search-tree', 'Medium'], ['Kth Smallest Element in a BST', 'kth-smallest-element-in-a-bst', 'Medium'], ['Lowest Common Ancestor of a Binary Search Tree', 'lowest-common-ancestor-of-a-binary-search-tree', 'Medium'], ['Delete Node in a BST', 'delete-node-in-a-bst', 'Medium']
  ],
  'Heaps': [
    ['Kth Largest Element in an Array', 'kth-largest-element-in-an-array', 'Medium'], ['Kth Largest Element in a Stream', 'kth-largest-element-in-a-stream', 'Easy'], ['Last Stone Weight', 'last-stone-weight', 'Easy'], ['K Closest Points to Origin', 'k-closest-points-to-origin', 'Medium'], ['Find Median from Data Stream', 'find-median-from-data-stream', 'Hard'], ['Merge k Sorted Lists', 'merge-k-sorted-lists', 'Hard']
  ],
  'Backtracking': [
    ['Subsets', 'subsets', 'Medium'], ['Permutations', 'permutations', 'Medium'], ['Combination Sum', 'combination-sum', 'Medium'], ['Subsets II', 'subsets-ii', 'Medium'], ['Palindrome Partitioning', 'palindrome-partitioning', 'Medium'], ['N-Queens', 'n-queens', 'Hard'], ['Sudoku Solver', 'sudoku-solver', 'Hard']
  ],
  'Tries': [
    ['Implement Trie (Prefix Tree)', 'implement-trie-prefix-tree', 'Medium'], ['Design Add and Search Words Data Structure', 'design-add-and-search-words-data-structure', 'Medium'], ['Word Search II', 'word-search-ii', 'Hard']
  ],
  'Graphs': [
    ['Number of Islands', 'number-of-islands', 'Medium'], ['Flood Fill', 'flood-fill', 'Easy'], ['Clone Graph', 'clone-graph', 'Medium'], ['Rotting Oranges', 'rotting-oranges', 'Medium'], ['Course Schedule', 'course-schedule', 'Medium'], ['Course Schedule II', 'course-schedule-ii', 'Medium'], ['Number of Provinces', 'number-of-provinces', 'Medium'], ['Is Graph Bipartite?', 'is-graph-bipartite', 'Medium'], ['Network Delay Time', 'network-delay-time', 'Medium'], ['Min Cost to Connect All Points', 'min-cost-to-connect-all-points', 'Medium'], ['Word Ladder', 'word-ladder', 'Hard'], ['Shortest Path in Binary Matrix', 'shortest-path-in-binary-matrix', 'Medium']
  ],
  'Disjoint Sets': [
    ['Number of Operations to Make Network Connected', 'number-of-operations-to-make-network-connected', 'Medium'], ['Redundant Connection', 'redundant-connection', 'Medium'], ['Accounts Merge', 'accounts-merge', 'Medium'], ['Most Stones Removed with Same Row or Column', 'most-stones-removed-with-same-row-or-column', 'Medium']
  ],
  'Range Queries': [
    ['Range Sum Query - Immutable', 'range-sum-query-immutable', 'Easy'], ['Range Sum Query - Mutable', 'range-sum-query-mutable', 'Medium'], ['Count of Range Sum', 'count-of-range-sum', 'Hard']
  ],
  'Greedy': [
    ['Assign Cookies', 'assign-cookies', 'Easy'], ['Jump Game', 'jump-game', 'Medium'], ['Jump Game II', 'jump-game-ii', 'Medium'], ['Gas Station', 'gas-station', 'Medium'], ['Partition Labels', 'partition-labels', 'Medium'], ['Candy', 'candy', 'Hard']
  ],
  'Dynamic Programming': [
    ['Min Cost Climbing Stairs', 'min-cost-climbing-stairs', 'Easy'], ['House Robber', 'house-robber', 'Medium'], ['House Robber II', 'house-robber-ii', 'Medium'], ['Coin Change', 'coin-change', 'Medium'], ['Longest Increasing Subsequence', 'longest-increasing-subsequence', 'Medium'], ['Longest Common Subsequence', 'longest-common-subsequence', 'Medium'], ['Unique Paths', 'unique-paths', 'Medium'], ['Partition Equal Subset Sum', 'partition-equal-subset-sum', 'Medium'], ['Word Break', 'word-break', 'Medium'], ['Edit Distance', 'edit-distance', 'Medium'], ['Burst Balloons', 'burst-balloons', 'Hard'], ['Regular Expression Matching', 'regular-expression-matching', 'Hard']
  ]
};

export const problems = Object.entries(catalog).flatMap(([topic, entries]) =>
  entries.map(([title, slug, difficulty, platform = 'leetcode']) => ({
    id: `${platform}:${slug}`, title, topic, difficulty, platform,
    url: platform === 'gfg' ? `https://www.geeksforgeeks.org/problems/${slug}/1` : `https://leetcode.com/problems/${slug}/`
  }))
);

export function videoSearch(topic, educator) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${educator} ${topic} data structures algorithms`)}`;
}
