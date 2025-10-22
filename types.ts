
export type Language = 'en-US' | 'ur-PK';

export interface Message {
  role: 'user' | 'assistant';
  text: string;
}

export type AppName = 'notepad' | 'chrome' | 'calculator';

export interface CommandAction {
  action: 'OPEN_APP' | 'GET_TIME' | 'SEARCH_WEB' | 'GREETING' | 'UNRECOGNIZED';
  payload: {
    appName?: AppName;
    query?: string;
  };
  response: string;
}
