import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0fdf4',
    justifyContent: 'center',
    padding: 24,
  },

  title: {
    color: '#166534',
    fontSize: 34,
    fontWeight: '900',
    marginBottom: 12,
    textAlign: 'center',
  },

  subtitle: {
    color: '#477e5e',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: '500',
  },

  inputContainer: {
    marginBottom: 20,
  },

  label: {
    color: '#166534',
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '600',
  },

  input: {
    backgroundColor: '#ffffff',
    color: '#166534',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  inputFocused: {
    borderColor: '#fbbf24',
    borderWidth: 2,
  },

  button: {
    backgroundColor: '#f59e0b',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#f59e0b',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },

  result: {
    color: '#16a34a',
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 30,
    padding: 16,
    backgroundColor: '#dcfce7',
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#16a34a',
  },

  image: {
    width: 220,
    height: 220,
    marginBottom: 30,
    alignSelf: 'center',
    tintColor: '#fbbf24',
    resizeMode: 'contain',
  },
});