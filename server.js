const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Career data
const careers = {
  technology: {
    title: 'Data Scientist',
    description: 'Data scientists utilize analytical, statistical, and programming skills to collect, analyze, and interpret large datasets. This career has high growth potential and matches your analytical skills and interest in technology.',
    salary: '$120,000 - $160,000',
    growth: '22% (Much faster than average)',
    educationPath: 'Bachelor\'s in Computer Science → Master\'s in Data Science → Certifications in Machine Learning & AI',
    skills: ['Technical Skills', 'Analytical Thinking', 'Communication', 'Problem Solving', 'Creativity', 'Leadership'],
    userSkills: [8, 9, 6, 8, 7, 5],
    requiredSkills: [9, 9, 7, 9, 6, 6],
    potential: [9, 8, 9, 8],
    potentialLabels: ['Job Growth', 'Salary Potential', 'Remote Opportunities', 'Job Satisfaction'],
    recommendations: [
      {
        title: 'Data Science Specialization',
        duration: '6 months',
        cost: 'Paid',
        description: 'Comprehensive program covering data visualization, machine learning, and data analysis.'
      },
      {
        title: 'Python for Data Science',
        duration: '8 weeks',
        cost: 'Free',
        description: 'Learn Python programming specifically for data analysis and visualization.'
      },
      {
        title: 'Machine Learning Fundamentals',
        duration: '12 weeks',
        cost: 'Paid',
        description: 'Introduction to machine learning algorithms and their practical applications.'
      }
    ]
  },
  business: {
    title: 'Financial Analyst',
    description: 'Financial analysts assess economic performance and provide guidance to businesses and individuals making investment decisions. This career suits your analytical skills and interest in business.',
    salary: '$80,000 - $120,000',
    growth: '6% (As fast as average)',
    educationPath: 'Bachelor\'s in Finance → CFA Certification → Master\'s in Business Administration',
    skills: ['Technical Skills', 'Analytical Thinking', 'Communication', 'Problem Solving', 'Creativity', 'Leadership'],
    userSkills: [6, 8, 8, 7, 6, 7],
    requiredSkills: [7, 8, 9, 8, 5, 8],
    potential: [6, 9, 7, 7],
    potentialLabels: ['Job Growth', 'Salary Potential', 'Remote Opportunities', 'Job Satisfaction'],
    recommendations: [
      {
        title: 'Financial Analysis Certification',
        duration: '3 months',
        cost: 'Paid',
        description: 'Learn financial modeling, valuation techniques, and investment analysis.'
      },
      {
        title: 'Business Analytics Course',
        duration: '4 weeks',
        cost: 'Free',
        description: 'Introduction to business analytics and data-driven decision making.'
      },
      {
        title: 'CFA Level I Preparation',
        duration: '6 months',
        cost: 'Paid',
        description: 'Comprehensive preparation for the Chartered Financial Analyst certification.'
      }
    ]
  },
  healthcare: {
    title: 'Healthcare Administrator',
    description: 'Healthcare administrators manage operations in healthcare facilities, ensuring efficient delivery of medical services. This career combines management skills with healthcare knowledge.',
    salary: '$100,000 - $140,000',
    growth: '18% (Much faster than average)',
    educationPath: 'Bachelor\'s in Healthcare Administration → Master\'s in Health Administration → Relevant Certifications',
    skills: ['Technical Skills', 'Analytical Thinking', 'Communication', 'Problem Solving', 'Creativity', 'Leadership'],
    userSkills: [5, 7, 9, 6, 5, 8],
    requiredSkills: [6, 7, 9, 7, 4, 9],
    potential: [8, 7, 6, 8],
    potentialLabels: ['Job Growth', 'Salary Potential', 'Remote Opportunities', 'Job Satisfaction'],
    recommendations: [
      {
        title: 'Healthcare Management Certificate',
        duration: '4 months',
        cost: 'Paid',
        description: 'Learn healthcare policy, operations management, and regulatory compliance.'
      },
      {
        title: 'Medical Terminology Course',
        duration: '6 weeks',
        cost: 'Free',
        description: 'Essential medical terminology for healthcare professionals.'
      },
      {
        title: 'Healthcare Leadership Program',
        duration: '8 weeks',
        cost: 'Paid',
        description: 'Develop leadership skills specific to healthcare environments.'
      }
    ]
  },
  arts: {
    title: 'UX Designer',
    description: 'UX designers create meaningful and relevant experiences for users of digital products, combining aspects of psychology, business, market research, design, and technology.',
    salary: '$90,000 - $130,000',
    growth: '13% (Faster than average)',
    educationPath: 'Bachelor\'s in Design → UX Certification → Portfolio Development',
    skills: ['Technical Skills', 'Analytical Thinking', 'Communication', 'Problem Solving', 'Creativity', 'Leadership'],
    userSkills: [7, 6, 8, 7, 9, 6],
    requiredSkills: [8, 6, 8, 8, 9, 7],
    potential: [7, 6, 8, 9],
    potentialLabels: ['Job Growth', 'Salary Potential', 'Remote Opportunities', 'Job Satisfaction'],
    recommendations: [
      {
        title: 'UX Design Specialization',
        duration: '5 months',
        cost: 'Paid',
        description: 'Complete UX design process from research to prototyping.'
      },
      {
        title: 'UI/UX Design Fundamentals',
        duration: '8 weeks',
        cost: 'Free',
        description: 'Introduction to user interface and user experience design principles.'
      },
      {
        title: 'Design Thinking Course',
        duration: '6 weeks',
        cost: 'Paid',
        description: 'Learn human-centered design methodologies and problem-solving techniques.'
      }
    ]
  },
  education: {
    title: 'Educational Technology Specialist',
    description: 'Educational technology specialists integrate technology into educational environments to enhance learning experiences and improve educational outcomes.',
    salary: '$70,000 - $100,000',
    growth: '7% (As fast as average)',
    educationPath: 'Bachelor\'s in Education → Master\'s in Educational Technology → Technology Certifications',
    skills: ['Technical Skills', 'Analytical Thinking', 'Communication', 'Problem Solving', 'Creativity', 'Leadership'],
    userSkills: [8, 7, 8, 7, 8, 7],
    requiredSkills: [9, 7, 9, 8, 7, 8],
    potential: [7, 6, 7, 9],
    potentialLabels: ['Job Growth', 'Salary Potential', 'Remote Opportunities', 'Job Satisfaction'],
    recommendations: [
      {
        title: 'Educational Technology Certificate',
        duration: '4 months',
        cost: 'Paid',
        description: 'Learn to integrate technology tools and platforms in educational settings.'
      },
      {
        title: 'Online Teaching Fundamentals',
        duration: '6 weeks',
        cost: 'Free',
        description: 'Essential skills for teaching in online and blended learning environments.'
      },
      {
        title: 'Learning Management Systems',
        duration: '8 weeks',
        cost: 'Paid',
        description: 'Master popular LMS platforms like Moodle, Canvas, and Blackboard.'
      }
    ]
  },
  science: {
    title: 'Research Scientist',
    description: 'Research scientists conduct experiments and studies to advance knowledge in their field, contributing to scientific discoveries and technological innovations.',
    salary: '$80,000 - $120,000',
    growth: '8% (Faster than average)',
    educationPath: 'Bachelor\'s in Science → Master\'s/PhD in Specialized Field → Research Certifications',
    skills: ['Technical Skills', 'Analytical Thinking', 'Communication', 'Problem Solving', 'Creativity', 'Leadership'],
    userSkills: [9, 9, 6, 9, 7, 5],
    requiredSkills: [10, 10, 7, 10, 6, 6],
    potential: [8, 7, 5, 7],
    potentialLabels: ['Job Growth', 'Salary Potential', 'Remote Opportunities', 'Job Satisfaction'],
    recommendations: [
      {
        title: 'Research Methodology Course',
        duration: '3 months',
        cost: 'Paid',
        description: 'Learn scientific research methods, data analysis, and academic writing.'
      },
      {
        title: 'Statistics for Researchers',
        duration: '8 weeks',
        cost: 'Free',
        description: 'Essential statistical methods for research and data analysis.'
      },
      {
        title: 'Scientific Writing Workshop',
        duration: '4 weeks',
        cost: 'Paid',
        description: 'Develop skills in writing research papers and grant proposals.'
      }
    ]
  },
  engineering: {
    title: 'Software Engineer',
    description: 'Software engineers design, develop, and maintain software systems, applying engineering principles to create reliable and efficient applications.',
    salary: '$110,000 - $150,000',
    growth: '22% (Much faster than average)',
    educationPath: 'Bachelor\'s in Computer Science/Engineering → Software Development Certifications → Advanced Specializations',
    skills: ['Technical Skills', 'Analytical Thinking', 'Communication', 'Problem Solving', 'Creativity', 'Leadership'],
    userSkills: [9, 8, 6, 8, 6, 5],
    requiredSkills: [10, 8, 7, 9, 5, 6],
    potential: [9, 8, 8, 7],
    potentialLabels: ['Job Growth', 'Salary Potential', 'Remote Opportunities', 'Job Satisfaction'],
    recommendations: [
      {
        title: 'Full-Stack Development Bootcamp',
        duration: '6 months',
        cost: 'Paid',
        description: 'Comprehensive training in front-end and back-end development technologies.'
      },
      {
        title: 'JavaScript Algorithms Course',
        duration: '8 weeks',
        cost: 'Free',
        description: 'Master algorithms and data structures using JavaScript.'
      },
      {
        title: 'Cloud Computing Certification',
        duration: '3 months',
        cost: 'Paid',
        description: 'Learn cloud platforms and deployment strategies for modern applications.'
      }
    ]
  },
  social: {
    title: 'Social Services Manager',
    description: 'Social services managers oversee programs and services that support individuals and communities in need, coordinating resources and advocating for social welfare.',
    salary: '$65,000 - $95,000',
    growth: '12% (Faster than average)',
    educationPath: 'Bachelor\'s in Social Work/Sociology → Master\'s in Social Administration → Professional Certifications',
    skills: ['Technical Skills', 'Analytical Thinking', 'Communication', 'Problem Solving', 'Creativity', 'Leadership'],
    userSkills: [5, 6, 9, 7, 6, 8],
    requiredSkills: [6, 7, 10, 8, 5, 9],
    potential: [7, 5, 6, 9],
    potentialLabels: ['Job Growth', 'Salary Potential', 'Remote Opportunities', 'Job Satisfaction'],
    recommendations: [
      {
        title: 'Social Work Administration Certificate',
        duration: '4 months',
        cost: 'Paid',
        description: 'Learn program management, policy development, and community advocacy.'
      },
      {
        title: 'Nonprofit Management Course',
        duration: '6 weeks',
        cost: 'Free',
        description: 'Essential skills for managing nonprofit organizations and social programs.'
      },
      {
        title: 'Grant Writing Workshop',
        duration: '4 weeks',
        cost: 'Paid',
        description: 'Develop skills in securing funding for social service programs.'
      }
    ]
  }
};

// Career matching algorithm
function matchCareer(userData) {
  const { interests, skills, education, goals, personality, workPreference, environment } = userData;

  // Primary matching based on interests
  let primaryCareer = careers[interests];

  // Adjust based on other factors
  if (personality === 'analytical' && skills.includes('analytical')) {
    if (interests === 'technology') primaryCareer = careers.technology;
    else if (interests === 'science') primaryCareer = careers.science;
  }

  if (personality === 'creative' && skills.includes('creative')) {
    if (interests === 'arts') primaryCareer = careers.arts;
  }

  if (personality === 'helping' && skills.includes('leadership')) {
    if (interests === 'social') primaryCareer = careers.social;
    else if (interests === 'healthcare') primaryCareer = careers.healthcare;
  }

  if (goals === 'entrepreneur' && personality === 'creative') {
    // Could suggest entrepreneurial careers, but for now keep primary
  }

  return primaryCareer;
}

// Routes
app.get('/', (req, res) => {
  res.render('index');
});

app.post('/submit', (req, res) => {
  const userData = {
    name: req.body.name,
    email: req.body.email,
    age: req.body.age,
    location: req.body.location,
    education: req.body.education,
    skills: req.body.skills ? (Array.isArray(req.body.skills) ? req.body.skills : [req.body.skills]) : [],
    experience: req.body.experience,
    interests: req.body.interests,
    goals: req.body.goals,
    industry: req.body.industry,
    workPreference: req.body['work-preference'],
    personality: req.body.personality,
    environment: req.body.environment
  };

  const careerMatch = matchCareer(userData);

  res.render('results', {
    userData: userData,
    career: careerMatch
  });
});

app.listen(PORT, () => {
  console.log(`CareerPath Pro server running on port ${PORT}`);
});
