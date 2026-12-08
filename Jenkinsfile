
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Blush Studio Pipeline Started!'
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building Blush Studio Node.js Website...'

                sh '''
                    docker build -t blush-studio:v1 .
                '''
            }
        }

        stage('Run Docker Container') {
            steps {
                echo 'Starting Blush Studio Website...'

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
                echo 'Testing Blush Studio Website...'

                sh '''
                    sleep 3

                    docker exec blush-studio-jenkins node -e "
const http = require('http');

http.get('http://127.0.0.1:3000/health', response => {
    let data = '';

    response.on('data', chunk => data += chunk);

    response.on('end', () => {
        const result = JSON.parse(data);

        assertHealthy = response.statusCode === 200 &&
                        result.status === 'healthy';

        if (!assertHealthy) {
            console.error('Application health check failed!');
            process.exit(1);
        }

        console.log('HTTP Status:', response.statusCode);
        console.log('Blush Studio application is responding!');
        console.log('Application test passed successfully!');
    });
}).on('error', error => {
    console.error('Application test failed:', error);
    process.exit(1);
});
"
                '''
            }
        }

        stage('Test Website Content') {
            steps {
                echo 'Testing Blush Studio Website Content...'

                sh '''
                    docker exec blush-studio-jenkins node -e "
const http = require('http');

http.get('http://127.0.0.1:3000/', response => {
    let page = '';

    response.on('data', chunk => page += chunk);

    response.on('end', () => {
        if (response.statusCode !== 200 ||
            !page.includes('Blush Studio')) {
            console.error('Website content test failed!');
            process.exit(1);
        }

        console.log('Blush Studio content found!');
        console.log('Website content test passed successfully!');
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
