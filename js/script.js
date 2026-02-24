const story = [
  {
    id: 1,
    title: "Thin Walls",
    text: "Maya is 15 years old. The apartment walls are so thin she can hear her neighbor coughing through the night. Her mom works two jobs, and the fridge hums louder than it should — mostly because there isn’t much inside it. Maya counts the slices of bread before bed. Three left. That has to last.",
    next: 2
  },
  {
    id: 2,
    title: "Morning Hallway",
    text: "At school, Maya keeps her hoodie on even though it’s warm. Her heart races for no reason she can explain. She worries someone will notice her worn shoes. Or worse — ask about them.",
    choices: [
      { 
        text: "Avoid everyone and go straight to class.", 
        next: 3,
        color: "#6C757D" // gray - withdrawal
      },
      { 
        text: "Talk to Jordan, the quiet boy who sits behind her in math.", 
        next: 4,
        color: "#4CAF50" // green - connection
      }
    ],
    defaultNext: 3
  },
  {
    id: 3,
    title: "Silent Desk",
    text: "Maya keeps her head down in class. Her stomach growls. Anxiety tightens in her chest when the teacher announces a group project. Group work means conversations. Conversations mean questions.",
    next: 5
  },
  {
    id: 4,
    title: "A Small Conversation",
    text: "Jordan notices her shaking hands and quietly offers half of his granola bar. 'I get it,' he says softly. 'My mom got laid off last month.' For a second, Maya feels less alone.",
    next: 5
  },
  {
    id: 5,
    title: "The Counselor’s Door",
    text: "Later that afternoon, Maya walks past the school counselor’s office. A poster reads: 'Free Meal Assistance & Mental Health Support.' Her pulse quickens. Asking for help feels dangerous. But so does staying silent.",
    choices: [
      { 
        text: "Keep walking. Handle it alone.", 
        next: 6,
        color: "#D9534F" // red - avoidance / stress
      },
      { 
        text: "Knock on the door.", 
        next: 7,
        color: "#0275D8" // blue - courage
      }
    ],
    defaultNext: 6
  },
  {
    id: 6,
    title: "Heavy Backpack",
    text: "Maya keeps walking. That night, she helps her mom calculate bills at the kitchen table. Rent is short again. Anxiety fills the room like smoke — invisible, choking. Maya lies awake imagining eviction notices.",
    next: 8
  },
  {
    id: 7,
    title: "A Quiet Office",
    text: "Inside the counselor’s office, Maya’s voice trembles. But she speaks. About food. About fear. About the constant buzzing anxiety. The counselor listens. There are programs. Meal vouchers. Free therapy sessions.",
    next: 8
  },
  {
    id: 8,
    title: "Jordan’s Secret",
    text: "The next week, Maya learns Jordan has been skipping lunch too. He admits he sometimes feels like he can’t breathe during class. Anxiety, he calls it. They sit together in the cafeteria — not eating much, but not alone.",
    choices: [
      { 
        text: "Suggest they both talk to the counselor together.", 
        next: 9,
        color: "#20C997" // teal - teamwork
      },
      { 
        text: "Pretend things are fine and change the subject.", 
        next: 10,
        color: "#F0AD4E" // orange - deflection
      }
    ],
    defaultNext: 9
  },
  {
    id: 9,
    title: "Shared Courage",
    text: "They walk to the counselor’s office together. It’s less terrifying that way. Poverty still exists. Bills still stack up. But Maya feels something new — support. Anxiety doesn’t disappear, but it loosens its grip.",
    next: 11
  },
  {
    id: 10,
    title: "Unspoken",
    text: "Maya laughs it off. They both do. But silence grows heavier. That night, Maya’s chest tightens again. Avoidance feels safer — but lonelier.",
    next: 11
  },
  {
    id: 11,
    title: "Open Window",
    text: "Weeks pass. The apartment is still small. Money is still tight. But Maya has started journaling. Sometimes she talks. Sometimes she stays quiet. Healing isn’t dramatic — it’s small, like opening a window in a stuffy room.\n\nFor the first time, Maya believes her future might be bigger than the walls around her."
  }
];