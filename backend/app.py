"""
CodeVibe Solutions - Main Flask Application
Modern coding education platform backend
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# Configuration
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'codevibe-secret-key')
app.config['DEBUG'] = os.getenv('DEBUG', 'True').lower() == 'true'

# Sample data structure (will be replaced with database)
PROGRAMS = [
    {
        'id': 1,
        'name': 'CodeVibe Junior',
        'description': 'Game-based coding for kids 7-14',
        'age_range': '7-14',
        'duration': '12 weeks',
        'level': 'Beginner',
        'technologies': ['Scratch', 'Python', 'Game Development'],
        'price': 299,
        'image': '/images/ninja-junior.jpg'
    },
    {
        'id': 2,
        'name': 'Full Stack Bootcamp',
        'description': 'Intensive 16-week career-focused program',
        'age_range': '18+',
        'duration': '16 weeks',
        'level': 'Intermediate to Advanced',
        'technologies': ['React', 'Node.js', 'Python', 'PostgreSQL', 'AWS'],
        'price': 12999,
        'image': '/images/fullstack-bootcamp.jpg'
    },
    {
        'id': 3,
        'name': 'AI & Machine Learning Track',
        'description': 'Master AI/ML with hands-on projects',
        'age_range': '16+',
        'duration': '20 weeks',
        'level': 'Advanced',
        'technologies': ['Python', 'TensorFlow', 'PyTorch', 'OpenAI', 'AWS'],
        'price': 15999,
        'image': '/images/ai-ml-track.jpg'
    },
    {
        'id': 4,
        'name': 'GenAI Mastery Program',
        'description': 'Code Smarter, Build Faster: Your GenAI Advantage - Master AI-powered development',
        'age_range': '16+',
        'duration': '14 weeks',
        'level': 'Intermediate to Advanced',
        'technologies': ['ChatGPT', 'GitHub Copilot', 'Claude', 'Prompt Engineering', 'AI-Assisted Coding'],
        'price': 2499,
        'image': '/images/genai-program.jpg',
        'is_genai': True
    },
    {
        'id': 5,
        'name': 'AI-Powered Full Stack Development',
        'description': 'Build modern applications with AI assistance and automation',
        'age_range': '18+',
        'duration': '16 weeks',
        'level': 'Advanced',
        'technologies': ['React', 'Node.js', 'AI APIs', 'Automated Testing', 'AI Code Generation'],
        'price': 3299,
        'image': '/images/ai-fullstack.jpg',
        'is_genai': True
    },
    {
        'id': 6,
        'name': 'Prompt Engineering & AI Integration',
        'description': 'Master the art of AI communication and integration',
        'age_range': '16+',
        'duration': '8 weeks',
        'level': 'Intermediate',
        'technologies': ['Prompt Design', 'API Integration', 'LangChain', 'Vector Databases', 'RAG Systems'],
        'price': 1899,
        'image': '/images/prompt-engineering.jpg',
        'is_genai': True
    },
    {
        'id': 7,
        'name': 'CodeVibe AWS Certifications',
        'description': 'Complete AWS certification training program - 7 certifications available',
        'age_range': '18+',
        'duration': '6-12 weeks',
        'level': 'Intermediate to Advanced',
        'technologies': ['AWS Cloud', 'Solutions Architecture', 'DevOps', 'Security', 'Machine Learning'],
        'price': 1799,
        'image': '/images/aws-certifications.jpg',
        'certification': 'Multiple AWS Certifications Available',
        'exam_code': 'Various',
        'is_aws_bundle': True,
        'aws_certifications': [
            {
                'name': 'AWS Solutions Architect Associate',
                'description': 'Design resilient and scalable AWS architectures',
                'duration': '8 weeks',
                'level': 'Intermediate',
                'price': 1999,
                'exam_code': 'SAA-C03',
                'technologies': ['EC2', 'S3', 'VPC', 'RDS', 'Lambda', 'CloudFormation']
            },
            {
                'name': 'AWS Developer Associate',
                'description': 'Build and deploy applications on AWS',
                'duration': '6 weeks',
                'level': 'Intermediate',
                'price': 1799,
                'exam_code': 'DVA-C02',
                'technologies': ['AWS SDK', 'Lambda', 'API Gateway', 'DynamoDB', 'CodePipeline']
            },
            {
                'name': 'AWS SysOps Administrator',
                'description': 'Master AWS operations and system administration',
                'duration': '8 weeks',
                'level': 'Intermediate',
                'price': 1899,
                'exam_code': 'SOA-C02',
                'technologies': ['CloudWatch', 'Systems Manager', 'Auto Scaling', 'IAM']
            },
            {
                'name': 'AWS Solutions Architect Professional',
                'description': 'Advanced enterprise AWS architecture',
                'duration': '12 weeks',
                'level': 'Advanced',
                'price': 2999,
                'exam_code': 'SAP-C02',
                'technologies': ['Advanced AWS', 'Multi-Account Strategy', 'Hybrid Architecture']
            },
            {
                'name': 'AWS DevOps Engineer Professional',
                'description': 'Advanced DevOps practices with CI/CD mastery',
                'duration': '10 weeks',
                'level': 'Advanced',
                'price': 2799,
                'exam_code': 'DOP-C02',
                'technologies': ['CodeCommit', 'CodeBuild', 'CodeDeploy', 'Terraform']
            },
            {
                'name': 'AWS Security Specialty',
                'description': 'Comprehensive AWS security and compliance',
                'duration': '8 weeks',
                'level': 'Advanced',
                'price': 2299,
                'exam_code': 'SCS-C02',
                'technologies': ['IAM', 'KMS', 'CloudTrail', 'GuardDuty', 'Security Hub']
            },
            {
                'name': 'AWS Machine Learning Specialty',
                'description': 'ML engineering and data science on AWS',
                'duration': '10 weeks',
                'level': 'Advanced',
                'price': 2599,
                'exam_code': 'MLS-C01',
                'technologies': ['SageMaker', 'Rekognition', 'Comprehend', 'ML Pipelines']
            }
        ]
    }
]

@app.route('/')
def home():
    return jsonify({
        'message': 'Welcome to CodeVibe Solutions API! 🚀',
        'version': '1.0.0',
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/programs')
def get_programs():
    """Get all available programs"""
    return jsonify({
        'success': True,
        'programs': PROGRAMS,
        'total': len(PROGRAMS)
    })

@app.route('/api/programs/<int:program_id>')
def get_program(program_id):
    """Get specific program details"""
    program = next((p for p in PROGRAMS if p['id'] == program_id), None)
    if not program:
        return jsonify({'success': False, 'error': 'Program not found'}), 404
    
    return jsonify({
        'success': True,
        'program': program
    })

@app.route('/api/aws-certifications')
def get_aws_certifications():
    """Get all AWS certification details"""
    aws_program = next((p for p in PROGRAMS if p.get('is_aws_bundle')), None)
    if not aws_program:
        return jsonify({'success': False, 'error': 'AWS certifications not found'}), 404
    
    return jsonify({
        'success': True,
        'certifications': aws_program['aws_certifications'],
        'total': len(aws_program['aws_certifications'])
    })

@app.route('/api/enroll', methods=['POST'])
def enroll_student():
    """Enroll a student in a program"""
    data = request.get_json()
    
    required_fields = ['name', 'email', 'program_id', 'age']
    if not all(field in data for field in required_fields):
        return jsonify({
            'success': False,
            'error': 'Missing required fields'
        }), 400
    
    # In a real app, this would save to database
    enrollment = {
        'id': 'ENR-' + str(datetime.now().timestamp()).replace('.', ''),
        'student_name': data['name'],
        'email': data['email'],
        'program_id': data['program_id'],
        'age': data['age'],
        'enrolled_at': datetime.now().isoformat(),
        'status': 'pending'
    }
    
    return jsonify({
        'success': True,
        'message': 'Enrollment successful! Welcome to CodeVibe Solutions! 🎉',
        'enrollment': enrollment
    })

@app.route('/api/contact', methods=['POST'])
def contact_form():
    """Handle contact form submissions"""
    data = request.get_json()
    
    required_fields = ['name', 'email', 'message']
    if not all(field in data for field in required_fields):
        return jsonify({
            'success': False,
            'error': 'Missing required fields'
        }), 400
    
    # In a real app, this would save to database and send email
    contact = {
        'id': 'CONTACT-' + str(datetime.now().timestamp()).replace('.', ''),
        'name': data['name'],
        'email': data['email'],
        'message': data['message'],
        'submitted_at': datetime.now().isoformat(),
        'status': 'new'
    }
    
    return jsonify({
        'success': True,
        'message': 'Thank you for contacting us! We\'ll get back to you soon.',
        'contact': contact
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5002)