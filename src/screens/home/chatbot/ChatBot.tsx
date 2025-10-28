import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {HeaderBack} from '../../../components';
import {queryGetAllMessage} from '../../../api/chatbot/chatbot.query';
import {useSelector} from 'react-redux';
import {getTokenState} from '../../../redux/slide/app.slice';
import Icon from 'react-native-vector-icons/Ionicons';
import {TypeChatBot} from '../../../type/typeChatbot';
import {BACKGROUND} from '../../../constants/Color';
import {SvgXml} from 'react-native-svg';
import {icon_send} from '../../../assets/svg/chatbot/icon_send';
import {SendBotSpecialties} from '../../../api/chatbot/chatbot.api';

export default function ChatBot() {
  const {
    list: dataMessage,
    refetch,
    isLoading,
    isFetching,
  } = queryGetAllMessage();
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    if (dataMessage && dataMessage.length > 0) {
      // Khi inverted, scroll xuống "dưới cùng" = offset 0
      setTimeout(() => {
        flatListRef.current?.scrollToOffset({offset: 0, animated: true});
      }, 100);
    }
  }, [dataMessage]);

  const handleSend = async () => {
    if (!message.trim()) return;
    setSending(true);
    try {
      await SendBotSpecialties(message);
      await refetch();
      setMessage('');
    } catch (error) {
      console.error('Send message error:', error);
    } finally {
      setSending(false);
    }
  };

  // Mỗi item chứa cả userMessage và botMessage
  const renderItem = ({item}: {item: TypeChatBot}) => {
    return (
      <View style={styles.chatPair}>
        {/* Tin nhắn user */}
        {item.userMessage ? (
          <View style={[styles.messageContainer, styles.userMessage]}>
            <Text style={[styles.messageText, styles.userText]}>
              {item.userMessage}
            </Text>
          </View>
        ) : null}

        {/* Tin nhắn bot */}
        {item.botMessage ? (
          <View style={[styles.messageContainer, styles.botMessage]}>
            <Text style={[styles.messageText, styles.botText]}>
              {item.botMessage}
            </Text>
          </View>
        ) : null}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.containerAppointment}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
      <HeaderBack title="Y tế thông minh" />

      {isLoading || isFetching ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={BACKGROUND} />
        </View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={dataMessage || []}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.chatContainer}
          showsVerticalScrollIndicator={false}
          inverted // giữ inverted
          onContentSizeChange={() =>
            flatListRef.current?.scrollToOffset({offset: 0, animated: true})
          }
        />
      )}

      {/* Ô nhập và nút gửi */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập tin nhắn..."
          value={message}
          onChangeText={setMessage}
          multiline
          returnKeyType="send"
        />
        <TouchableOpacity
          style={styles.sendButton}
          onPress={handleSend}
          disabled={sending}>
          {sending ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <SvgXml xml={icon_send} />
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  containerAppointment: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatContainer: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  chatPair: {
    marginBottom: 10,
  },
  messageContainer: {
    maxWidth: '80%',
    borderRadius: 18,
    padding: 10,
    marginVertical: 4,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: BACKGROUND,
    borderBottomRightRadius: 4,
  },
  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#E5E5EA',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
  },
  userText: {
    color: '#fff',
  },
  botText: {
    color: '#000',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  input: {
    flex: 1,
    maxHeight: 120,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: '#F0F0F0',
  },
  sendButton: {
    backgroundColor: BACKGROUND,
    padding: 10,
    marginLeft: 8,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
