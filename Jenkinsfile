
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Python Flask Pipeline Started!'
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                dir('Python') {
                    sh '''
                        docker build -t python-flask-app:v1 .
                    '''
                }
            }
        }

        stage('Run Docker Container') {
            steps {
                sh '''
                    docker rm -f python-flask-jenkins || true

                    docker run -d \
                        --name python-flask-jenkins \
                        -p 5002:5000 \
                        python-flask-app:v1
                '''
            }
        }

        stage('Test Application') {
            steps {
                sh '''
                    sleep 3

                    docker exec python-flask-jenkins python -c "
from urllib.request import urlopen
response = urlopen('http://127.0.0.1:5000')
body = response.read().decode()
print(body)
assert body == 'Hello, World!'
"
                '''
            }
        }
    }

    post {
        success {
            echo 'Python Flask Pipeline Completed Successfully!'
        }

        failure {
            echo 'Python Flask Pipeline Failed!'
        }

        always {
            echo 'Pipeline Execution Finished.'
        }
    }
}
