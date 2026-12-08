
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Pink Theory Pipeline Started!'
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building Pink Theory Website...'

                sh '''
                    docker build -t python-flask-app:v1 .
                '''
            }
        }

        stage('Run Docker Container') {
            steps {
                echo 'Starting Pink Theory Website...'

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
                echo 'Testing Pink Theory Website...'

                sh '''
                    sleep 3

                    docker exec python-flask-jenkins python -c "
from urllib.request import urlopen

response = urlopen('http://127.0.0.1:5000')
page = response.read().decode()

assert response.status == 200, 'Website is not responding!'
assert 'Pink Theory' in page, 'Website title not found!'

print('HTTP Status:', response.status)
print('Pink Theory website is responding!')
print('Application test passed successfully!')
"
                '''
            }
        }
    }

    post {
        success {
            echo 'Pink Theory Pipeline Completed Successfully!'
        }

        failure {
            echo 'Pink Theory Pipeline Failed!'
        }

        always {
            echo 'Pipeline Execution Finished.'
        }
    }
}
