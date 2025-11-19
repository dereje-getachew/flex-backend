"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.hostawayApi = void 0;
const axios_1 = __importDefault(require("axios"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const HOSTAWAY_API_BASE = 'https://api.hostaway.com/v1';
const HOSTAWAY_ACCOUNT_ID = process.env.HOSTAWAY_ACCOUNT_ID || '61148';
const HOSTAWAY_API_KEY = process.env.HOSTAWAY_API_KEY || 'f94377ebbbb479490bb3ec364649168dc443dda2e4830facaf5de2e74ccc9152';
console.log('🎯 Hostaway SANDBOX API Configuration:');
console.log('   Mode: SANDBOX (returns empty data)');
console.log('   Account ID:', HOSTAWAY_ACCOUNT_ID);
console.log('   API Key:', HOSTAWAY_API_KEY ? '✅ Provided' : '❌ Missing');
console.log('   Note: Using provided mock data as specified in requirements');
exports.hostawayApi = axios_1.default.create({
    baseURL: HOSTAWAY_API_BASE,
    headers: {
        'Authorization': `Bearer ${HOSTAWAY_API_KEY}`,
        'Content-Type': 'application/json',
        'Cache-control': 'no-cache'
    },
    timeout: 15000
});
exports.hostawayApi.interceptors.request.use((config) => {
    console.log(`🔗 Connecting to Hostaway SANDBOX: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
}, (error) => {
    console.error('❌ Hostaway SANDBOX request error:', error);
    return Promise.reject(error);
});
exports.hostawayApi.interceptors.response.use((response) => {
    console.log(`✅ Hostaway SANDBOX connected (using mock data): ${response.status}`);
    return response;
}, (error) => {
    console.error('❌ Hostaway SANDBOX connection issue (using mock data):', error.message);
    throw error;
});
//# sourceMappingURL=apiClient.js.map