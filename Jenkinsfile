pipeline {
    agent any
    triggers {
        pollSCM ('H/5 * * * *')
    }
    stages {
        stage('Checkout') {
            steps {
                git 'https://github.com/Akshavya2509/jenkins-repo.git'
            }
        }
        stage('Build') {
            steps {
                echo 'Building the project...'
            }
        }
        stage('Test') {
            steps {
                echo 'Running tests...'
            }
        }
        stage('Deploy') {
            steps {
                echo 'Deploying application'
            }
        }
    }
}