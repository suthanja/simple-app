pipeline {
    agent any

    environment {
        IMAGE_NAME = "simple-app"
    }

    stages {
        stage('Test') {
            steps {
                echo "🧪 Running tests..."
                sh 'node test.js'
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    echo "🐳 Building Docker image..."
                    sh "docker build -t ${IMAGE_NAME}:latest ."
                }
            }
        }

        stage('Deploy on EC2') {
            steps {
                echo "🚀 Deploying locally on EC2..."
                sh '''
                docker stop simple-app || true
                docker rm simple-app || true
                docker run -d --name simple-app -p 3000:3000 ${IMAGE_NAME}:latest
                '''
            }
        }
    }

    post {
        success {
            echo "✅ Build and Deployment successful!"
        }
        failure {
            echo "❌ Build failed!"
        }
    }
}
