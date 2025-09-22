import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, BookOpen, Briefcase, GraduationCap, 
  Target, Star, MapPin, Clock, DollarSign, Users,
  Award, ExternalLink, Heart, ChevronRight, Filter
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { Student, CareerPath, Scholarship, Mentor } from '../../types';
import { careerService } from '../../services/careerService';

export const CareerGuidance: React.FC = () => {
  const { user } = useAuth();
  const student = user as Student;
  const [activeTab, setActiveTab] = useState('recommendations');
  const [careerPaths, setCareerPaths] = useState<CareerPath[]>([]);
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [selectedCareer, setSelectedCareer] = useState<CareerPath | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCareerData();
  }, []);

  const loadCareerData = async () => {
    try {
      const [recommendations, availableScholarships] = await Promise.all([
        careerService.getCareerRecommendations(student),
        careerService.getScholarships(student)
      ]);
      
      setCareerPaths(recommendations);
      setScholarships(availableScholarships);
      
      // Mock mentors data
      setMentors([
        {
          id: '1',
          name: 'Dr. Priya Nair',
          avatar: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150',
          specialization: ['Engineering', 'Technology'],
          experience: 15,
          rating: 4.9,
          followers: 1250,
          bio: 'Former Google engineer, now helping students navigate tech careers',
          availability: ['Weekends', 'Evenings'],
          pricePerSession: 500,
          verified: true
        },
        {
          id: '2',
          name: 'Prof. Rajesh Kumar',
          avatar: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=150',
          specialization: ['Medicine', 'Research'],
          experience: 20,
          rating: 4.8,
          followers: 890,
          bio: 'Medical researcher and NEET mentor with 95% success rate',
          availability: ['Weekdays'],
          pricePerSession: 750,
          verified: true
        }
      ]);
      
      setLoading(false);
    } catch (error) {
      console.error('Failed to load career data:', error);
      setLoading(false);
    }
  };

  const renderRecommendations = () => (
    <div className="space-y-6">
      {/* AI Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-6 text-white"
      >
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-white bg-opacity-20 p-3 rounded-full">
            <TrendingUp className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold">AI Career Insights</h2>
            <p className="text-purple-100">Based on your performance and interests</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white bg-opacity-10 rounded-2xl p-4">
            <h3 className="font-semibold mb-2">Strong Subjects</h3>
            <div className="flex flex-wrap gap-2">
              {student.preferences.favoriteSubjects.map(subject => (
                <span key={subject} className="bg-white bg-opacity-20 px-2 py-1 rounded-full text-xs">
                  {subject}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-white bg-opacity-10 rounded-2xl p-4">
            <h3 className="font-semibold mb-2">Career Match</h3>
            <p className="text-2xl font-bold">87%</p>
            <p className="text-xs text-purple-100">Engineering alignment</p>
          </div>
          <div className="bg-white bg-opacity-10 rounded-2xl p-4">
            <h3 className="font-semibold mb-2">Success Rate</h3>
            <p className="text-2xl font-bold">92%</p>
            <p className="text-xs text-purple-100">Based on similar profiles</p>
          </div>
        </div>
      </motion.div>

      {/* Career Recommendations */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Recommended Career Paths</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {careerPaths.map((career, index) => (
            <motion.div
              key={career.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedCareer(career)}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">{career.title}</h4>
                  <p className="text-gray-600 text-sm">{career.description}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  career.category === 'higher-studies' ? 'bg-blue-100 text-blue-700' :
                  career.category === 'government' ? 'bg-green-100 text-green-700' :
                  'bg-purple-100 text-purple-700'
                }`}>
                  {career.category.replace('-', ' ')}
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <DollarSign className="h-4 w-4" />
                  <span>{career.averageSalary}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <TrendingUp className="h-4 w-4" />
                  <span>{career.growthRate} growth</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <BookOpen className="h-4 w-4" />
                  <span>{career.subjects.slice(0, 2).join(', ')}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {career.scholarships && career.scholarships.length > 0 && (
                    <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs">
                      {career.scholarships.length} scholarships
                    </span>
                  )}
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderScholarships = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Available Scholarships</h2>
        <p className="text-gray-600">Financial support for your educational journey</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scholarships.map((scholarship, index) => (
          <motion.div
            key={scholarship.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-full">
                <Award className="h-6 w-6 text-green-600" />
              </div>
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                {scholarship.category}
              </span>
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-2">{scholarship.name}</h3>
            <p className="text-gray-600 text-sm mb-4">By {scholarship.provider}</p>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Amount</span>
                <span className="font-semibold text-green-600">{scholarship.amount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Deadline</span>
                <span className="font-semibold text-red-600">
                  {scholarship.deadline.toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">Eligibility</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                {scholarship.eligibility.slice(0, 2).map((req, idx) => (
                  <li key={idx} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button className="w-full bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2">
              <span>Apply Now</span>
              <ExternalLink className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderMentors = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Connect with Mentors</h2>
        <p className="text-gray-600">Get personalized guidance from industry experts</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {mentors.map((mentor, index) => (
          <motion.div
            key={mentor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-start space-x-4 mb-4">
              <div className="relative">
                <img 
                  src={mentor.avatar} 
                  alt={mentor.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                {mentor.verified && (
                  <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white rounded-full p-1">
                    <Star className="h-3 w-3" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900">{mentor.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{mentor.bio}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>{mentor.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{mentor.followers}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{mentor.experience}y exp</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">Specialization</h4>
              <div className="flex flex-wrap gap-2">
                {mentor.specialization.map(spec => (
                  <span key={spec} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-sm text-gray-600">Session Price</span>
                <p className="font-semibold text-gray-900">₹{mentor.pricePerSession}/hour</p>
              </div>
              <div className="text-right">
                <span className="text-sm text-gray-600">Available</span>
                <p className="font-semibold text-gray-900">{mentor.availability.join(', ')}</p>
              </div>
            </div>

            <div className="flex space-x-3">
              <button className="flex-1 bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition-colors">
                Book Session
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
                <Heart className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderCareerDetail = () => {
    if (!selectedCareer) return null;

    const roadmap = careerService.generateCareerRoadmap(selectedCareer, student.grade);

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-8 text-white mb-8">
          <button
            onClick={() => setSelectedCareer(null)}
            className="mb-4 text-blue-100 hover:text-white"
          >
            ← Back to recommendations
          </button>
          
          <h1 className="text-3xl font-bold mb-2">{selectedCareer.title}</h1>
          <p className="text-blue-100 mb-6">{selectedCareer.description}</p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white bg-opacity-10 rounded-2xl p-4">
              <DollarSign className="h-6 w-6 mb-2" />
              <p className="text-sm text-blue-100">Average Salary</p>
              <p className="text-xl font-bold">{selectedCareer.averageSalary}</p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-2xl p-4">
              <TrendingUp className="h-6 w-6 mb-2" />
              <p className="text-sm text-blue-100">Growth Rate</p>
              <p className="text-xl font-bold">{selectedCareer.growthRate}</p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-2xl p-4">
              <GraduationCap className="h-6 w-6 mb-2" />
              <p className="text-sm text-blue-100">Category</p>
              <p className="text-xl font-bold capitalize">{selectedCareer.category.replace('-', ' ')}</p>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Requirements */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Requirements</h2>
              <ul className="space-y-2">
                {selectedCareer.requirements.map((req, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <span className="text-gray-700">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Roadmap */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Your Career Roadmap</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-green-600 mb-2">🎯 Immediate Actions</h3>
                  <ul className="space-y-1 ml-4">
                    {roadmap.immediate.map((action: string, index: number) => (
                      <li key={index} className="text-gray-700 text-sm">• {action}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-blue-600 mb-2">📅 Short Term (1-2 years)</h3>
                  <ul className="space-y-1 ml-4">
                    {roadmap.shortTerm.map((action: string, index: number) => (
                      <li key={index} className="text-gray-700 text-sm">• {action}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-purple-600 mb-2">🚀 Long Term (3+ years)</h3>
                  <ul className="space-y-1 ml-4">
                    {roadmap.longTerm.map((action: string, index: number) => (
                      <li key={index} className="text-gray-700 text-sm">• {action}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Key Subjects */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-bold text-gray-900 mb-4">Key Subjects</h3>
              <div className="space-y-2">
                {selectedCareer.subjects.map(subject => (
                  <div key={subject} className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm">
                    {subject}
                  </div>
                ))}
              </div>
            </div>

            {/* Important Exams */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-bold text-gray-900 mb-4">Important Exams</h3>
              <div className="space-y-2">
                {selectedCareer.exams.map(exam => (
                  <div key={exam} className="bg-green-50 text-green-700 px-3 py-2 rounded-lg text-sm">
                    {exam}
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Required */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-bold text-gray-900 mb-4">Skills to Develop</h3>
              <div className="space-y-2">
                {selectedCareer.skills.map(skill => (
                  <div key={skill} className="bg-purple-50 text-purple-700 px-3 py-2 rounded-lg text-sm">
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            {/* Top Colleges */}
            {selectedCareer.colleges && (
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="font-bold text-gray-900 mb-4">Top Colleges</h3>
                <div className="space-y-2">
                  {selectedCareer.colleges.slice(0, 4).map(college => (
                    <div key={college} className="text-gray-700 text-sm py-1">
                      • {college}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (selectedCareer) {
    return renderCareerDetail();
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full mb-4"
        >
          <TrendingUp className="h-6 w-6" />
          <span className="font-semibold">Career Guidance</span>
        </motion.div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Plan Your Future</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover career paths, scholarships, and connect with mentors to achieve your dreams
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center mb-8">
        <div className="bg-gray-100 rounded-2xl p-1 flex space-x-1">
          {[
            { id: 'recommendations', label: 'Career Paths', icon: Target },
            { id: 'scholarships', label: 'Scholarships', icon: Award },
            { id: 'mentors', label: 'Mentors', icon: Users }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {activeTab === 'recommendations' && renderRecommendations()}
      {activeTab === 'scholarships' && renderScholarships()}
      {activeTab === 'mentors' && renderMentors()}
    </div>
  );
};