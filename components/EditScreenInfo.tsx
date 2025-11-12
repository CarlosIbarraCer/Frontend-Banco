import { Text, View } from 'react-native';

import { useLanguage } from '../contexts/LanguageContext';

export const EditScreenInfo = ({ path }: { path: string }) => {
  const { translate } = useLanguage();
  const title = translate('Abre el código de esta pantalla:');
  const description = translate('Modifica cualquier texto, guarda el archivo y la app se actualizará sola.');

  return (
    <View>
      <View className={styles.getStartedContainer}>
        <Text className={styles.getStartedText}>{title}</Text>
        <View className={styles.codeHighlightContainer + styles.homeScreenFilename}>
          <Text>{path}</Text>
        </View>
        <Text className={styles.getStartedText}>{description}</Text>
      </View>
    </View>
  );
};

const styles = {
  codeHighlightContainer: `rounded-md px-1`,
  getStartedContainer: `items-center mx-12`,
  getStartedText: `text-lg leading-6 text-center`,
  helpContainer: `items-center mx-5 mt-4`,
  helpLink: `py-4`,
  helpLinkText: `text-center`,
  homeScreenFilename: `my-2`,
};
