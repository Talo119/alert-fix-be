import { loadWhatsappConfig } from './whatsapp.config.js';

const env = {
  WHATSAPP_ACCESS_TOKEN: 'token',
  WHATSAPP_PHONE_NUMBER_ID: '123',
  WHATSAPP_API_VERSION: 'v23.0',
  WHATSAPP_TEMPLATE_NAME: 'recordatorio_mantenimiento',
  WHATSAPP_CONFIRMATION_TEMPLATE_NAME: 'confirmacion_proximo_servicio',
  WHATSAPP_TEMPLATE_LANG: 'es',
  WHATSAPP_DEFAULT_COUNTRY_CODE: '504',
  WHATSAPP_APP_SECRET: 'app-secret',
  WHATSAPP_WEBHOOK_VERIFY_TOKEN: 'verify-token',
};

describe('loadWhatsappConfig', () => {
  it('lee todas las variables', () => {
    expect(loadWhatsappConfig(env)).toEqual({
      accessToken: 'token',
      phoneNumberId: '123',
      apiVersion: 'v23.0',
      templateName: 'recordatorio_mantenimiento',
      confirmationTemplateName: 'confirmacion_proximo_servicio',
      templateLang: 'es',
      confirmationTemplateLang: 'es',
      defaultCountryCode: '504',
      appSecret: 'app-secret',
      webhookVerifyToken: 'verify-token',
    });
  });

  it('usa WHATSAPP_CONFIRMATION_TEMPLATE_LANG para la plantilla de confirmación', () => {
    const cfg = loadWhatsappConfig({
      ...env,
      WHATSAPP_TEMPLATE_LANG: 'en_US',
      WHATSAPP_CONFIRMATION_TEMPLATE_LANG: 'es',
    });
    expect(cfg.templateLang).toBe('en_US');
    expect(cfg.confirmationTemplateLang).toBe('es');
  });

  it('falla nombrando las variables que faltan o están vacías', () => {
    expect(() =>
      loadWhatsappConfig({
        ...env,
        WHATSAPP_ACCESS_TOKEN: '',
        WHATSAPP_PHONE_NUMBER_ID: undefined,
      }),
    ).toThrow(/WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID/);
  });

  it('falla si falta la plantilla de confirmación', () => {
    expect(() =>
      loadWhatsappConfig({
        ...env,
        WHATSAPP_CONFIRMATION_TEMPLATE_NAME: undefined,
      }),
    ).toThrow(/WHATSAPP_CONFIRMATION_TEMPLATE_NAME/);
  });

  it.each(['WHATSAPP_APP_SECRET', 'WHATSAPP_WEBHOOK_VERIFY_TOKEN'])(
    'falla si falta %s',
    (name) => {
      expect(() => loadWhatsappConfig({ ...env, [name]: undefined })).toThrow(
        new RegExp(name),
      );
    },
  );

  it('falla si el código de país no son dígitos', () => {
    expect(() =>
      loadWhatsappConfig({ ...env, WHATSAPP_DEFAULT_COUNTRY_CODE: '+504' }),
    ).toThrow(/WHATSAPP_DEFAULT_COUNTRY_CODE/);
  });
});
