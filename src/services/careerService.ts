import { CareerPath, Scholarship, Student } from '../types';

class CareerService {
  private careerPaths: CareerPath[] = [
    {
      id: 'engineering',
      title: 'Engineering',
      description: 'Design and build solutions to technical problems',
      category: 'higher-studies',
      requirements: ['Strong Math & Physics', 'Problem-solving skills', 'JEE Main/Advanced'],
      subjects: ['Mathematics', 'Physics', 'Chemistry'],
      exams: ['JEE Main', 'JEE Advanced', 'BITSAT', 'VITEEE'],
      averageSalary: '₹6-15 LPA',
      growthRate: '8-12% annually',
      skills: ['Programming', 'Analytical Thinking', 'Project Management'],
      colleges: ['IIT Delhi', 'IIT Bombay', 'NIT Trichy', 'BITS Pilani'],
      scholarships: [
        {
          id: 'inspire',
          name: 'INSPIRE Scholarship',
          provider: 'Government of India',
          amount: '₹80,000/year',
          eligibility: ['Top 1% in Class 12', 'Science stream'],
          deadline: new Date('2024-07-31'),
          applicationLink: 'https://inspire-dst.gov.in',
          category: 'Merit-based'
        }
      ]
    },
    {
      id: 'medicine',
      title: 'Medicine',
      description: 'Diagnose, treat, and prevent diseases',
      category: 'higher-studies',
      requirements: ['Strong Biology & Chemistry', 'NEET qualification', 'Empathy'],
      subjects: ['Biology', 'Chemistry', 'Physics'],
      exams: ['NEET UG', 'AIIMS', 'JIPMER'],
      averageSalary: '₹8-25 LPA',
      growthRate: '10-15% annually',
      skills: ['Medical Knowledge', 'Communication', 'Decision Making'],
      colleges: ['AIIMS Delhi', 'CMC Vellore', 'JIPMER', 'KGMU'],
      scholarships: [
        {
          id: 'pmss',
          name: 'PM Scholarship Scheme',
          provider: 'Ministry of Defence',
          amount: '₹2,500/month',
          eligibility: ['Children of Ex-servicemen', 'Merit-based'],
          deadline: new Date('2024-08-15'),
          applicationLink: 'https://ksb.gov.in',
          category: 'Need-based'
        }
      ]
    },
    {
      id: 'civil-services',
      title: 'Civil Services',
      description: 'Serve the nation through administrative roles',
      category: 'government',
      requirements: ['Graduate degree', 'General knowledge', 'Leadership skills'],
      subjects: ['History', 'Geography', 'Political Science', 'Current Affairs'],
      exams: ['UPSC CSE', 'State PSC', 'SSC CGL'],
      averageSalary: '₹7-20 LPA',
      growthRate: '5-8% annually',
      skills: ['Public Administration', 'Communication', 'Policy Analysis'],
      colleges: ['Any recognized university'],
      scholarships: []
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      description: 'Promote products and services through digital channels',
      category: 'vocational',
      requirements: ['Creative thinking', 'Basic computer skills', 'Communication'],
      subjects: ['English', 'Computer Science', 'Business Studies'],
      exams: ['Google Ads Certification', 'Facebook Blueprint', 'HubSpot Certification'],
      averageSalary: '₹3-8 LPA',
      growthRate: '15-20% annually',
      skills: ['SEO/SEM', 'Content Creation', 'Analytics', 'Social Media'],
      colleges: ['Online courses', 'Digital marketing institutes'],
      scholarships: []
    }
  ];

  async getCareerRecommendations(student: Student): Promise<CareerPath[]> {
    // AI-based career recommendations based on student's performance and interests
    const recommendations: CareerPath[] = [];
    
    // Analyze student's subject performance
    const strongSubjects = this.analyzeSubjectStrength(student);
    
    // Match with career paths
    this.careerPaths.forEach(career => {
      const matchScore = this.calculateMatchScore(career, student, strongSubjects);
      if (matchScore > 0.6) {
        recommendations.push(career);
      }
    });

    // Sort by match score (in a real implementation)
    return recommendations.slice(0, 5);
  }

  private analyzeSubjectStrength(student: Student): string[] {
    // Analyze student's performance in different subjects
    // This would be based on actual quiz scores, time spent, etc.
    const strongSubjects: string[] = [];
    
    if (student.preferences.favoriteSubjects.includes('math')) {
      strongSubjects.push('Mathematics', 'Physics');
    }
    if (student.preferences.favoriteSubjects.includes('science')) {
      strongSubjects.push('Biology', 'Chemistry', 'Physics');
    }
    
    return strongSubjects;
  }

  private calculateMatchScore(career: CareerPath, student: Student, strongSubjects: string[]): number {
    let score = 0;
    
    // Interest match
    if (student.careerInterests.includes(career.id)) {
      score += 0.4;
    }
    
    // Subject match
    const subjectMatches = career.subjects.filter(subject => 
      strongSubjects.includes(subject)
    ).length;
    score += (subjectMatches / career.subjects.length) * 0.4;
    
    // Grade appropriateness
    if (student.grade >= 10) {
      score += 0.2;
    }
    
    return score;
  }

  async getScholarships(student: Student): Promise<Scholarship[]> {
    const eligibleScholarships: Scholarship[] = [];
    
    this.careerPaths.forEach(career => {
      if (career.scholarships) {
        career.scholarships.forEach(scholarship => {
          if (this.isEligibleForScholarship(scholarship, student)) {
            eligibleScholarships.push(scholarship);
          }
        });
      }
    });
    
    return eligibleScholarships;
  }

  private isEligibleForScholarship(scholarship: Scholarship, student: Student): boolean {
    // Check eligibility criteria
    // This is a simplified check - real implementation would be more complex
    
    if (student.grade < 10) return false;
    
    // Check merit requirements
    if (scholarship.category === 'Merit-based' && student.level < 5) {
      return false;
    }
    
    return true;
  }

  async getCareerPath(id: string): Promise<CareerPath | null> {
    return this.careerPaths.find(career => career.id === id) || null;
  }

  async getAllCareerPaths(): Promise<CareerPath[]> {
    return this.careerPaths;
  }

  async getCareerPathsByCategory(category: string): Promise<CareerPath[]> {
    return this.careerPaths.filter(career => career.category === category);
  }

  generateCareerRoadmap(careerPath: CareerPath, currentGrade: number): any {
    const roadmap = {
      immediate: [],
      shortTerm: [],
      longTerm: []
    };

    if (currentGrade <= 10) {
      roadmap.immediate.push('Focus on core subjects: ' + careerPath.subjects.join(', '));
      roadmap.immediate.push('Build strong foundation in Mathematics and Science');
      
      roadmap.shortTerm.push('Choose appropriate stream in Class 11');
      roadmap.shortTerm.push('Start preparing for entrance exams: ' + careerPath.exams.join(', '));
      
      roadmap.longTerm.push('Apply for top colleges');
      roadmap.longTerm.push('Develop relevant skills: ' + careerPath.skills.join(', '));
    } else if (currentGrade <= 12) {
      roadmap.immediate.push('Intensive preparation for: ' + careerPath.exams.join(', '));
      roadmap.immediate.push('Apply for scholarships');
      
      roadmap.shortTerm.push('College applications and counseling');
      roadmap.shortTerm.push('Skill development programs');
      
      roadmap.longTerm.push('Internships and practical experience');
      roadmap.longTerm.push('Network building in chosen field');
    }

    return roadmap;
  }
}

export const careerService = new CareerService();