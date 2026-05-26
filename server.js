const express = require('express');
const app = express();
const http = require('http').createServer(app);

// 전 세계 손님들과 실시간으로 수다 떨게 해주는 핵심 도구(Socket.io)
const io = require('socket.io')(http, {
    cors: {
        origin: "*", // 누구나 내 채팅 서버에 접속할 수 있게 문을 활짝 열어둡니다!
        methods: ["GET", "POST"]
    }
});

// 누군가 내 서버 주소로 딱 접속했을 때 일어나는 일
io.on('connection', (socket) => {
    console.log('📱 새로운 손님이 채팅방에 입장했습니다!');

    // 손님이 채팅 메시지를 보냈을 때 주인장이 할 일
    socket.on('chat message', (msg) => {
        console.log('받은 메시지: ' + msg);
        
        // 받은 대화 내용을 채팅방에 있는 '모든 사람'에게 번개처럼 배달합니다!
        io.emit('chat message', msg);
    });

    // 손님이 스마트폰 창을 닫고 나갔을 때
    socket.on('disconnect', () => {
        console.log('👋 손님이 나갔습니다.');
    });
});

// Render 서버가 열어줄 기본 문(포트) 번호 설정
const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log(`🚀 채팅 서버가 ${PORT}번 포트에서 맛있게 구워지는 중!`);
});
