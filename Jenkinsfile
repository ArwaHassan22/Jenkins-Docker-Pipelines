
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Blush Studio Pipeline Started!'
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building Node.js Multi-Stage Image...'

                dir('nodejs') {
                    sh 'docker build -t blush-studio:v1 .'
                }
            }
        }

        stage('Run Docker Container') {
            steps {
                echo 'Starting Blush Studio...'

                sh '''
                    docker rm -f blush-studio-jenkins || true

                    docker run -d \
                        --name blush-studio-jenkins \
                        -p 5003:3000 \
                        blush-studio:v1
                '''
            }
        }

        stage('Test Application') {
            steps {
                echo 'Testing Node.js Application...'

                sh '''
                    sleep 3

                    docker exec blush-studio-jenkins node -e "
const http = require('http');

http.get('http://localhost:3000/health', response => {
    let data = '';

    response.on('data', chunk => data += chunk);

    response.on('end', () => {
        const result = JSON.parse(data);

        if (response.statusCode !== 200 || result.status !== 'healthy') {
            console.error('Health test failed!');
            process.exit(1);
        }

        console.log('Health test passed!');
    });
}).on('error', error => {
    console.error(error);
    process.exit(1);
});
"
                '''
            }
        }

        stage('Test Website Content') {
            steps {
                sh '''
                    docker exec blush-studio-jenkins node -e "
const http = require('http');

http.get('http://localhost:3000/', response => {
    let page = '';

    response.on('data', chunk => page += chunk);

    response.on('end', () => {
        if (!page.includes('Blush Studio') ||
            !page.includes('Ideas in')) {
            console.error('Website content test failed!');
            process.exit(1);
        }

        console.log('Website content test passed!');
    });
}).on('error', error => {
    console.error(error);
    process.exit(1);
});
"
                '''
            }
        }
    }

    post {
        success {
            echo 'Blush Studio Pipeline Completed Successfully!'
        }

        failure {
            echo 'Blush Studio Pipeline Failed!'
        }

        always {
            echo 'Pipeline Execution Finished.'
        }
    }
}
