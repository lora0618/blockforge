import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { 
	PanelBody, 
	ToggleControl, 
	TextControl,
	TextareaControl,
	SelectControl,
	RangeControl,
	ColorPicker,
	Card,
	CardBody
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import './editor.scss';
import './style.scss';

const WhatsAppIcon = () => (
	<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
		<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
	</svg>
);

registerBlockType('blockforge/whatsapp-cta', {
	edit: (props) => {
		const { attributes, setAttributes } = props;
		const { 
			whatsappNumber,
			message,
			messageHe,
			tooltipText,
			tooltipTextHe,
			isRtl,
			position,
			enablePulse,
			buttonSize,
			backgroundColor,
			showOnMobile,
			showOnDesktop,
			offsetBottom,
			offsetSide
		} = attributes;

		const blockProps = useBlockProps({
			className: 'blockforge-whatsapp-cta-editor'
		});

		const getWhatsAppLink = () => {
			const msg = isRtl ? messageHe : message;
			return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
		};

		const sizeClass = `blockforge-whatsapp-cta--${buttonSize}`;
		const positionClass = `blockforge-whatsapp-cta--${position}`;
		const pulseClass = enablePulse ? 'blockforge-whatsapp-cta--pulse' : '';

		return (
			<>
				<InspectorControls>
					<PanelBody title={__('WhatsApp Settings', 'blockforge')} initialOpen={true}>
						<TextControl
							label={__('WhatsApp Number', 'blockforge')}
							help={__('Include country code (e.g., 972549955666)', 'blockforge')}
							value={whatsappNumber}
							onChange={(value) => setAttributes({ whatsappNumber: value })}
						/>
						<TextareaControl
							label={__('Pre-filled Message (English)', 'blockforge')}
							help={__('This message will appear in the WhatsApp chat', 'blockforge')}
							value={message}
							onChange={(value) => setAttributes({ message: value })}
							rows={3}
						/>
						<TextareaControl
							label={__('Pre-filled Message (Hebrew)', 'blockforge')}
							value={messageHe}
							onChange={(value) => setAttributes({ messageHe: value })}
							rows={3}
						/>
					</PanelBody>

					<PanelBody title={__('Display Settings', 'blockforge')} initialOpen={true}>
						<ToggleControl
							label={__('RTL Mode (Hebrew)', 'blockforge')}
							checked={isRtl}
							onChange={(value) => setAttributes({ isRtl: value })}
						/>
						<SelectControl
							label={__('Position', 'blockforge')}
							value={position}
							options={[
								{ label: __('Bottom Right (LTR)', 'blockforge'), value: 'bottom-right' },
								{ label: __('Bottom Left (RTL)', 'blockforge'), value: 'bottom-left' }
							]}
							onChange={(value) => setAttributes({ position: value })}
						/>
						<SelectControl
							label={__('Button Size', 'blockforge')}
							value={buttonSize}
							options={[
								{ label: __('Small', 'blockforge'), value: 'small' },
								{ label: __('Medium', 'blockforge'), value: 'medium' },
								{ label: __('Large', 'blockforge'), value: 'large' }
							]}
							onChange={(value) => setAttributes({ buttonSize: value })}
						/>
						<ToggleControl
							label={__('Enable Pulse Animation', 'blockforge')}
							checked={enablePulse}
							onChange={(value) => setAttributes({ enablePulse: value })}
						/>
					</PanelBody>

					<PanelBody title={__('Tooltip Text', 'blockforge')} initialOpen={false}>
						<TextControl
							label={__('Tooltip (English)', 'blockforge')}
							value={tooltipText}
							onChange={(value) => setAttributes({ tooltipText: value })}
						/>
						<TextControl
							label={__('Tooltip (Hebrew)', 'blockforge')}
							value={tooltipTextHe}
							onChange={(value) => setAttributes({ tooltipTextHe: value })}
						/>
					</PanelBody>

					<PanelBody title={__('Visibility', 'blockforge')} initialOpen={false}>
						<ToggleControl
							label={__('Show on Mobile', 'blockforge')}
							checked={showOnMobile}
							onChange={(value) => setAttributes({ showOnMobile: value })}
						/>
						<ToggleControl
							label={__('Show on Desktop', 'blockforge')}
							checked={showOnDesktop}
							onChange={(value) => setAttributes({ showOnDesktop: value })}
						/>
					</PanelBody>

					<PanelBody title={__('Position Offsets', 'blockforge')} initialOpen={false}>
						<RangeControl
							label={__('Bottom Offset (px)', 'blockforge')}
							value={offsetBottom}
							onChange={(value) => setAttributes({ offsetBottom: value })}
							min={0}
							max={100}
						/>
						<RangeControl
							label={__('Side Offset (px)', 'blockforge')}
							value={offsetSide}
							onChange={(value) => setAttributes({ offsetSide: value })}
							min={0}
							max={100}
						/>
					</PanelBody>

					<PanelBody title={__('Colors', 'blockforge')} initialOpen={false}>
						<Card>
							<CardBody>
								<p><strong>{__('Button Color', 'blockforge')}</strong></p>
								<ColorPicker
									color={backgroundColor}
									onChange={(value) => setAttributes({ backgroundColor: value })}
								/>
							</CardBody>
						</Card>
					</PanelBody>
				</InspectorControls>

				<div {...blockProps}>
					<div className="blockforge-whatsapp-cta-editor__preview">
						<div className="blockforge-whatsapp-cta-editor__info">
							<WhatsAppIcon />
							<div>
								<h3>{__('WhatsApp CTA Button', 'blockforge')}</h3>
								<p>
									{__('This button will float on your website. Position:', 'blockforge')} <strong>{position}</strong>
								</p>
								<p className="blockforge-whatsapp-cta-editor__settings">
									{__('Size:', 'blockforge')} {buttonSize} | 
									{__(' Pulse:', 'blockforge')} {enablePulse ? __('Yes', 'blockforge') : __('No', 'blockforge')}
								</p>
							</div>
						</div>
						<div 
							className={`blockforge-whatsapp-cta ${positionClass} ${sizeClass} ${pulseClass}`}
							style={{
								'--bf-whatsapp-bg': backgroundColor,
								'--bf-whatsapp-bottom': `${offsetBottom}px`,
								'--bf-whatsapp-side': `${offsetSide}px`,
								position: 'relative',
								margin: '2rem auto'
							}}
						>
							<a 
								href={getWhatsAppLink()}
								className="blockforge-whatsapp-cta__button"
								target="_blank"
								rel="noopener noreferrer"
								onClick={(e) => e.preventDefault()}
							>
								<WhatsAppIcon />
								<span className="blockforge-whatsapp-cta__tooltip">
									{isRtl ? tooltipTextHe : tooltipText}
								</span>
							</a>
						</div>
					</div>
				</div>
			</>
		);
	},

	save: ({ attributes }) => {
		const { 
			whatsappNumber,
			message,
			messageHe,
			tooltipText,
			tooltipTextHe,
			isRtl,
			position,
			enablePulse,
			buttonSize,
			backgroundColor,
			showOnMobile,
			showOnDesktop,
			offsetBottom,
			offsetSide
		} = attributes;

		const blockProps = useBlockProps.save({
			className: `blockforge-whatsapp-cta blockforge-whatsapp-cta--${position} blockforge-whatsapp-cta--${buttonSize} ${enablePulse ? 'blockforge-whatsapp-cta--pulse' : ''}`,
			'data-show-mobile': showOnMobile,
			'data-show-desktop': showOnDesktop
		});

		const getWhatsAppLink = () => {
			const msg = isRtl ? messageHe : message;
			return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
		};

		const WhatsAppIcon = () => (
			<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
				<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
			</svg>
		);

		return (
			<div 
				{...blockProps}
				style={{
					'--bf-whatsapp-bg': backgroundColor,
					'--bf-whatsapp-bottom': `${offsetBottom}px`,
					'--bf-whatsapp-side': `${offsetSide}px`
				}}
			>
				<a 
					href={getWhatsAppLink()}
					className="blockforge-whatsapp-cta__button"
					target="_blank"
					rel="noopener noreferrer"
					aria-label={isRtl ? tooltipTextHe : tooltipText}
				>
					<WhatsAppIcon />
					<span className="blockforge-whatsapp-cta__tooltip">
						{isRtl ? tooltipTextHe : tooltipText}
					</span>
				</a>
			</div>
		);
	}
});
