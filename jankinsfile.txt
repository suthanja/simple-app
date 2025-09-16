pipeline {
  agent any
  environment {
    IMAGE = "<DOCKERHUB_USER>/simple-app"
    DOCKER_CREDENTIALS_ID = "dockerhub-creds"
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Build & Test') {
      steps {
        sh '''
          docker run --rm -v $(pwd):/app -w /app node:18-alpine \
          sh -c "npm install && npm test"
        '''
      }
    }

    stage('Build Docker Image') {
      steps {
        sh "docker build -t ${IMAGE}:${BUILD_NUMBER} ."
      }
    }

    stage('Push to Docker Hub') {
      steps {
        withCredentials([usernamePassword(credentialsId: env.DOCKER_CREDENTIALS_ID,
                                          usernameVariable: 'DOCKER_USER',
                                          passwordVariable: 'DOCKER_PASS')]) {
          sh '''
            echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin
            docker push ${IMAGE}:${BUILD_NUMBER}
          '''
        }
      }
    }

    stage('Deploy on EC2') {
      steps {
        sh '''
          docker rm -f simple-app || true
          docker run -d -p 3000:3000 --name simple-app ${IMAGE}:${BUILD_NUMBER}
        '''
      }
    }
  }

  post {
    success {
      echo "✅ Build and deployment successful!"
    }
    failure {
      echo "❌ Build failed!"
    }
  }
}
